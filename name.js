/* Hero name as liquid white porcelain — same relief as the LITS site, on paper white.
   The text is drawn on a canvas, turned into a distance field and lit in a shader.
   Without WebGL (or JS) the plain <h1> text stays visible. */
(function () {
  "use strict";
  var h1 = document.querySelector(".name"), cv = document.querySelector(".name-gl"), hero = document.querySelector(".hero");
  if (!h1 || !cv || !hero) return;
  var TEXT = h1.querySelector(".name-txt").textContent.toUpperCase();
  var FONT = '"Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif', WEIGHT = 600;
  var LIP = 1.42;        // outer edge of the letters, in half-strokes
  var gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: true });
  if (!gl || !gl.getExtension("OES_texture_float")) return;

  /* ── 1. distance field ───────────────────────────────────────── */
  function edt(f, w, h) {               // squared euclidean distance transform (Felzenszwalb)
    var n = Math.max(w, h), z = new Float32Array(n + 1), v = new Int32Array(n), d = new Float32Array(n), g = new Float32Array(n), x, y;
    function line(len) {
      var k = 0, q, s; v[0] = 0; z[0] = -1e20; z[1] = 1e20;
      for (q = 1; q < len; q++) {
        s = ((g[q] + q * q) - (g[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
        while (s <= z[k]) { k--; s = ((g[q] + q * q) - (g[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); }
        k++; v[k] = q; z[k] = s; z[k + 1] = 1e20;
      }
      for (k = 0, q = 0; q < len; q++) { while (z[k + 1] < q) k++; d[q] = (q - v[k]) * (q - v[k]) + g[v[k]]; }
    }
    for (x = 0; x < w; x++) { for (y = 0; y < h; y++) g[y] = f[y * w + x]; line(h); for (y = 0; y < h; y++) f[y * w + x] = d[y]; }
    for (y = 0; y < h; y++) { for (x = 0; x < w; x++) g[x] = f[y * w + x]; line(w); for (x = 0; x < w; x++) f[y * w + x] = d[x]; }
  }
  function blur(a, w, h, r) {           // three box passes ≈ gaussian: softens the skeleton ridges
    var src = a, dst = new Float32Array(a.length), t, p, x, y, o, acc;
    for (p = 0; p < 3; p++) {
      for (y = 0; y < h; y++) {
        o = y * w; acc = 0; for (x = -r; x <= r; x++) acc += src[o + Math.min(w - 1, Math.max(0, x))];
        for (x = 0; x < w; x++) { dst[o + x] = acc / (2 * r + 1); acc += src[o + Math.min(w - 1, x + r + 1)] - src[o + Math.max(0, x - r)]; }
      }
      t = src; src = dst; dst = t;
      for (x = 0; x < w; x++) {
        acc = 0; for (y = -r; y <= r; y++) acc += src[Math.min(h - 1, Math.max(0, y)) * w + x];
        for (y = 0; y < h; y++) { dst[y * w + x] = acc / (2 * r + 1); acc += src[Math.min(h - 1, y + r + 1) * w + x] - src[Math.max(0, y - r) * w + x]; }
      }
      t = src; src = dst; dst = t;
    }
    return src;
  }

  /* ── 2. shader ───────────────────────────────────────────────── */
  var VS = "attribute vec2 p; varying vec2 v; void main(){ v = p*.5+.5; gl_Position = vec4(p,0.,1.); }";
  var FS = [
    "precision highp float;",
    "varying vec2 v;",
    "uniform sampler2D uH; uniform vec2 uFS, uRes, uM, uVel; uniform float uT, uF, uAA, uK, uLip; uniform vec2 uSh;",
    "float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }",
    "float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);",
    "  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }",
    "float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<3;i++){ s+=a*noise(p); p=p*2.03+vec2(1.7,9.2); a*=.5; } return s; }",
    "float field(vec2 t){",
    "  t = clamp(t, 0., 1.); vec2 st = vec2(t.x, 1.-t.y)*uFS - .5, i0 = floor(st), fr = st - i0;",
    "  float a = texture2D(uH,(i0+vec2(.5,.5))/uFS).r, b = texture2D(uH,(i0+vec2(1.5,.5))/uFS).r;",
    "  float c = texture2D(uH,(i0+vec2(.5,1.5))/uFS).r, d = texture2D(uH,(i0+vec2(1.5,1.5))/uFS).r;",
    "  return mix(mix(a,b,fr.x), mix(c,d,fr.x), fr.y); }",
    // x = height, y = distance to the centre of the stroke (1 = edge of the glyph)
    "vec2 relief(vec2 p){",
    "  vec2 asp = vec2(uRes.x/uRes.y, 1.), d = (p-uM)*asp;",
    "  float f = exp(-dot(d,d)/.09)*uF;",
    "  vec2 q = p - uVel*f*.07 - (p-uM)*f*.09;",
    "  q += .0035*vec2(sin(p.y*8.+uT*.45)/asp.x, cos(p.x*6.+uT*.37));",
    "  float dist = field(q);",
    "  float tube = sqrt(max(0., 1.-dist*dist)) + .18*exp(-pow((dist-1.)/.35, 2.));",
    "  vec2 w = p*asp*.62;",
    "  float waves = fbm(w + vec2(uT*.018, -uT*.013) + .8*fbm(w*1.2 - uT*.008));",
    "  return vec2(tube*.55 + waves*.42 + f*.16, dist); }",
    "void main(){",
    "  vec2 px = 3./uRes, c = relief(v);",
    "  float alpha = 1. - smoothstep(uLip-uAA, uLip+uAA, c.y);",
    // soft shadow on the paper, down and to the right
    "  float sd = field(v + vec2(-uSh.x, uSh.y));",
    "  float shadow = .30*(1.-smoothstep(uLip-.5, uLip+.75, sd));",
    "  if (alpha <= 0.) { gl_FragColor = vec4(0.,0.,0.,shadow); return; }",
    "  float hx = relief(v+vec2(px.x,0.)).x - relief(v-vec2(px.x,0.)).x;",
    "  float hy = relief(v+vec2(0.,px.y)).x - relief(v-vec2(0.,px.y)).x;",
    "  vec3 n = normalize(vec3(-hx*uK, -hy*uK, 1.)), r = reflect(vec3(0.,0.,-1.), n);",
    "  vec2 m = clamp(uM, 0., 1.) - .5;",
    "  float s1 = pow(max(dot(r, normalize(vec3(m.x*.35-.45, m.y*.35+.55, .55))), 0.), 40.);",
    "  float s2 = pow(max(dot(r, normalize(vec3(.7,-.4,.35))), 0.), 22.);",
    "  vec2 rm = r.xy + m*.25;",
    "  float p1 = exp(-pow((rm.x+rm.y*.35-.32)/.07, 2.))*smoothstep(-.2, .5, rm.y);",
    "  float p2 = exp(-pow((rm.y-rm.x*.2+.38)/.06, 2.))*smoothstep(-.6, .2, rm.x)*.55;",
    "  float sky = smoothstep(.2, .95, r.y)*.06, fres = pow(1.-max(n.z,0.), 2.5);",
    "  float slope = 1. - n.z, key = dot(n, normalize(vec3(m.x*.4-.40, m.y*.4+.60, .75)));",
    "  vec3 col = mix(vec3(.50,.51,.54), vec3(.975), smoothstep(-.25, .72, key));",
    // dark studio panels mirrored on the glaze: the black lines of LITS, inverted
    "  col -= vec3(.42,.41,.39)*(p1+p2)*smoothstep(0., .06, slope);",
    "  col -= vec3(.20)*fres + vec3(.16)*s2 - sky;",
    "  col += vec3(1.)*s1*.8;",
    "  col += (hash(v*uRes + fract(uT)) - .5)/255.*2.;",
    "  col = clamp(col, 0., 1.);",
    "  gl_FragColor = vec4(col*alpha, alpha + shadow*(1.-alpha)); }"
  ].join("\n");
  function shader(type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    return s;
  }
  var pr = gl.createProgram();
  gl.attachShader(pr, shader(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, shader(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]
    .forEach(function (p) { gl.texParameteri(gl.TEXTURE_2D, p[0], p[1]); });
  var U = {}; ["uFS", "uRes", "uM", "uVel", "uT", "uF", "uAA", "uK", "uLip", "uSh"].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
  gl.uniform1f(U.uLip, LIP);

  /* ── 3. layout: edge to edge of the screen ────────────────────── */
  var W = 0, H = 0, lastW = 0;
  function layout() {
    var vw = document.documentElement.clientWidth, side = Math.max(6, vw * .01), avail = vw - 2 * side;
    if (vw === lastW) return;
    lastW = vw;

    var c = document.createElement("canvas"), x = c.getContext("2d"), letters = TEXT.split("");
    x.font = WEIGHT + " 1000px " + FONT;
    var ms = letters.map(function (l) { return x.measureText(l); }), last = ms.length - 1;
    var iInk = x.measureText("l"), stroke = iInk.actualBoundingBoxRight + iInk.actualBoundingBoxLeft;   // at 1000px
    var lip = (LIP - 1) * stroke / 2, gap = stroke * .22;
    var i, adv = 0;
    for (i = 0; i < last; i++) adv += ms[i].width + gap;
    var left = -ms[0].actualBoundingBoxLeft, right = adv + ms[last].actualBoundingBoxRight;
    var asc = ms[0].actualBoundingBoxAscent, desc = Math.max.apply(null, ms.map(function (m) { return m.actualBoundingBoxDescent; }));
    var k = avail / (right - left + 2 * lip);
    var boxW = (right - left + 2 * lip) * k, boxH = (asc + desc + 2 * lip) * k;
    var bleed = Math.ceil(Math.max(14, stroke * k * .7));              // room for the mouse to pull the letters
    W = Math.ceil(boxW) + 2 * bleed; H = Math.ceil(boxH) + 2 * bleed;

    h1.style.marginLeft = side - parseFloat(getComputedStyle(hero).paddingLeft) + "px"; h1.style.width = boxW + "px"; h1.style.height = boxH + "px";
    cv.style.width = W + "px"; cv.style.height = H + "px"; cv.style.left = cv.style.top = -bleed + "px";
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); gl.viewport(0, 0, cv.width, cv.height);

    var sc = Math.min(1, 1100 / W) * (W < 700 ? Math.min(dpr, 1100 / W) : 1);
    var fw = Math.round(W * sc), fh = Math.round(H * sc), n = fw * fh; c.width = fw; c.height = fh;
    x.font = WEIGHT + " " + 1000 * k * sc + "px " + FONT; x.fillStyle = "#fff"; x.textBaseline = "alphabetic";
    var xx = bleed + (lip - left) * k, base = bleed + (lip + asc) * k;
    letters.forEach(function (l, j) { x.fillText(l, xx * sc, base * sc); xx += (ms[j].width + gap) * k; });
    var px = x.getImageData(0, 0, fw, fh).data, out = new Float32Array(n), inn = new Float32Array(n), f = new Float32Array(n);
    var rg = stroke * k * sc / 2;
    for (i = 0; i < n; i++) { var on = px[i * 4 + 3] > 127; out[i] = on ? 0 : 1e20; inn[i] = on ? 1e20 : 0; }
    edt(out, fw, fh); edt(inn, fw, fh);
    for (i = 0; i < n; i++) {
      var sd = (out[i] > 0 ? Math.sqrt(out[i]) : -Math.sqrt(inn[i])) + (.5 - px[i * 4 + 3] / 255) * .9;
      f[i] = Math.min(9, Math.max(0, 1 + sd / rg));
    }
    f = blur(f, fw, fh, Math.max(1, Math.round(rg * .32)));
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, fw, fh, 0, gl.LUMINANCE, gl.FLOAT, f);
    var half = stroke * k * dpr / 2;                                   // half stroke in device pixels
    gl.uniform2f(U.uFS, fw, fh); gl.uniform2f(U.uRes, cv.width, cv.height);
    gl.uniform2f(U.uSh, .22 * half / cv.width, .42 * half / cv.height);
    gl.uniform1f(U.uAA, .9 / half);
    gl.uniform1f(U.uK, 48 * half / 72);                                // same slope as on LITS at any size
  }

  /* ── 4. mouse and loop (only while the hero is on screen) ─────── */
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var m = [.5, .5], mm = [.5, .5], vel = [0, 0], force = 0, target = 0, visible = true, running = false;
  function draw(t) {
    gl.uniform2f(U.uM, mm[0], mm[1]); gl.uniform2f(U.uVel, vel[0], vel[1]);
    gl.uniform1f(U.uT, t); gl.uniform1f(U.uF, force);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  function frame(now) {
    if (!visible) { running = false; return; }
    var nx = mm[0] + (m[0] - mm[0]) * .08, ny = mm[1] + (m[1] - mm[1]) * .08;
    vel = [vel[0] * .9 + (nx - mm[0]) * 2.2, vel[1] * .9 + (ny - mm[1]) * 2.2];
    var mag = Math.hypot(vel[0], vel[1]); if (mag > .35) vel = [vel[0] * .35 / mag, vel[1] * .35 / mag];
    mm = [nx, ny]; force += (target - force) * .05;
    draw(now / 1000); requestAnimationFrame(frame);
  }
  function play() { if (!running && visible && !still) { running = true; requestAnimationFrame(frame); } }
  function start() {
    layout(); draw(0); h1.classList.add("gl"); play();
    var wait; window.addEventListener("resize", function () { clearTimeout(wait); wait = setTimeout(function () { layout(); draw(performance.now() / 1000); }, 120); });
    if (still) return;
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var b = cv.getBoundingClientRect();
      m = [(e.clientX - b.left) / b.width, 1 - (e.clientY - b.top) / b.height]; target = 1;
    }, { passive: true });
    document.documentElement.addEventListener("mouseleave", function () { target = 0; });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visible = es[es.length - 1].isIntersecting; play(); }).observe(cv);
  }
  cv.addEventListener("webglcontextlost", function () { visible = false; h1.classList.remove("gl"); });
  // wait for the web font: the relief is built from it
  var go = document.fonts && document.fonts.load
    ? Promise.race([document.fonts.load(WEIGHT + ' 200px "Inter Tight"', TEXT), new Promise(function (r) { setTimeout(r, 2500); })]) : Promise.resolve();
  go.catch(function () {}).then(start);
})();
