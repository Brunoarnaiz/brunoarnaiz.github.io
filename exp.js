/* Work experience: a chain that gives way at its weakest link, and a timeline where one path branches off another. */
(function () {
  "use strict";
  var slide = document.getElementById("experience");
  if (!slide) return;
  var NS = "http://www.w3.org/2000/svg", still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function es() { return document.documentElement.lang === "es" ? 1 : 0; }
  function el(parent, tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; }
  function clamp(x) { return Math.min(1, Math.max(0, x)); }

  /* ── the chain ── */
  var chain = (function () {
    var svg = document.getElementById("v-chain"), note = document.getElementById("v-chain-note");
    var TEAM = [["Sales", "Ventas"], ["Purchasing", "Compras"], ["Office", "Oficina"], ["Warehouse", "Almacén"], ["Delivery", "Reparto"]];
    var W = 640, Y = 92, P = 124, X0 = 72, R = 24, H = 43;             // pitch, first centre, half height and half width of a link
    var defs = el(svg, "defs", {}), g = el(defs, "linearGradient", { id: "steel", gradientUnits: "userSpaceOnUse", x1: 0, y1: Y - R - 8, x2: 0, y2: Y + R + 8 });
    [[0, "#fff"], [.3, "#A9ADB8"], [.5, "#F4F5F7"], [.72, "#8A8E99"], [1, "#E8E9ED"]].forEach(function (s) { el(g, "stop", { offset: s[0], "stop-color": s[1] }); });
    var left = el(svg, "g", {}), right = el(svg, "g", {}), weak = 3, t = 0, said = "", shake;
    var links = TEAM.map(function (name, i) {
      function half(side, d) {
        var h = el(side, "g", { class: "link" });
        el(h, "path", { d: d, class: "metal" });
        h.addEventListener("click", function () { if (weak !== i || t > 3) { weak = i; t = 0; build(); } });
        return h;
      }
      var L = "M0 " + (Y - R) + "H" + (R - H) + "A" + R + " " + R + " 0 0 0 " + (R - H) + " " + (Y + R) + "H0";
      var Rr = "M0 " + (Y - R) + "H" + (H - R) + "A" + R + " " + R + " 0 0 1 " + (H - R) + " " + (Y + R) + "H0";
      var o = { a: half(left, L), b: half(right, Rr), x: X0 + i * P };
      o.hit = el(o.a, "rect", { x: -H, y: Y - R - 44, width: 2 * H, height: 2 * R + 56, fill: "transparent" });
      o.label = el(svg, "text", { y: Y - R - 26, class: "who" });
      o.label.addEventListener("click", function () { weak = i; t = 0; build(); });
      return o;
    });
    /* links seen edge-on, joining the others */
    var pins = []; for (var i = 0; i <= TEAM.length; i++) pins.push(el(left, "rect", { x: -32, y: Y - 6, width: 64, height: 12, rx: 6, class: "pin" }));
    function build() {
      links.forEach(function (l, i) {
        (i <= weak ? left : right).appendChild(l.a); (i < weak ? left : right).appendChild(l.b);
        [l.a, l.b, l.label].forEach(function (n) { n.classList.toggle("weak", i === weak); });
      });
      pins.forEach(function (p, i) { (i <= weak ? left : right).appendChild(p); });
      svg.classList.remove("broken");
    }
    build();
    return function (dt) {
      t += dt; if (t > 7.2) { weak = (weak + 1 + Math.floor(Math.random() * (TEAM.length - 1))) % TEAM.length; t = 0; build(); }
      var pull = clamp((t - .4) / 2.4), broken = t > 2.9, f = broken ? t - 2.9 : 0, back = clamp((t - 6.3) / .8); back = back * back * (3 - 2 * back);
      var stretch = broken ? 0 : pull * pull * 16; shake = broken ? 0 : pull * pull * 1.6 * Math.sin(t * 70);
      links.forEach(function (l, i) {
        var side = i < weak ? -1 : i > weak ? 1 : 0, x = l.x + side * stretch * .5 + shake * (i === weak ? 1 : .4);
        var gap = i === weak ? stretch * .5 : 0;
        l.a.setAttribute("transform", "translate(" + (x - gap) + " 0)"); l.b.setAttribute("transform", "translate(" + (x + gap) + " 0)");
        l.label.setAttribute("x", l.x); l.label.textContent = TEAM[i][es()];
      });
      pins.forEach(function (p, i) { p.setAttribute("transform", "translate(" + (X0 - P / 2 + i * P + (i <= weak ? -1 : 1) * stretch * .5) + " 0)"); });
      /* once it snaps, each side swings from its own end */
      var swing = broken ? (1 - Math.exp(-3.2 * f) * Math.cos(f * 8)) * (1 - back) : 0, xw = links[weak].x;
      var la = Math.atan(58 / Math.max(90, xw)) * 57.3 * swing, ra = Math.atan(58 / Math.max(90, W - xw)) * 57.3 * swing;
      left.setAttribute("transform", "rotate(" + la + " 0 " + Y + ") translate(" + -16 * swing + " 0)"); right.setAttribute("transform", "rotate(" + -ra + " " + W + " " + Y + ") translate(" + 16 * swing + " 0)");
      svg.classList.toggle("broken", broken && back < .5);
      var name = TEAM[weak][es()], text = broken && back < .5 ? (es() ? "Falla " + name + " y se para todo" : name + " fails and everything stops") : (es() ? "Pulsa un eslabón para debilitarlo" : "Click a link to weaken it");
      if (text !== said) note.textContent = said = text;
    };
  })();

  /* ── the timeline: the job runs straight on, my own path leaves it a year ago ── */
  var line = (function () {
    var box = document.getElementById("v-time"), svg = box.querySelector("svg"), steps = [].slice.call(box.querySelectorAll("li"));
    var job, own, jobBg, ownBg, drops = [], t = 0, at = [], tall = false;
    jobBg = el(svg, "path", { class: "rail" }); ownBg = el(svg, "path", { class: "rail" });
    job = el(svg, "path", { class: "job", pathLength: 1 }); own = el(svg, "path", { class: "own", pathLength: 1 });
    for (var i = 0; i < 5; i++) drops.push({ e: el(svg, "circle", { r: 4, class: i < 2 ? "d-job" : "d-own" }), t: (i < 2 ? i / 2 : (i - 2) / 3) });
    var dots = steps.map(function (s, i) { return el(svg, "circle", { r: 8, class: "stop" + (i > 1 ? " mine" : "") }); });
    function lay() {
      var b = box.getBoundingClientRect(), k = box.offsetWidth ? b.width / box.offsetWidth : 1; if (!box.offsetWidth) return;
      tall = getComputedStyle(steps[0].parentNode).flexDirection === "column";
      at = steps.map(function (s) { var r = s.getBoundingClientRect(); return tall ? (r.top - b.top) / k + 11 : (r.left - b.left) / k + 9; });
      var w = box.offsetWidth, h = box.offsetHeight, a, c, n = at.length - 1;
      if (tall) { a = "M9 " + at[0] + "V" + h; c = "M9 " + at[1] + "C9 " + (at[1] + 50) + " 30 " + (at[1] + 20) + " 30 " + (at[1] + 70) + "V" + h; }
      else { var y = svg.clientHeight, lo = y - 12, hi = 14, m = (at[2] - at[1]); a = "M" + at[0] + " " + lo + "H" + w; c = "M" + at[1] + " " + lo + "C" + (at[1] + m * .55) + " " + lo + " " + (at[1] + m * .4) + " " + hi + " " + (at[2] - 6) + " " + hi + "H" + w; }
      [jobBg, job].forEach(function (p) { p.setAttribute("d", a); }); [ownBg, own].forEach(function (p) { p.setAttribute("d", c); });
      dots.forEach(function (d, i) { d.setAttribute("cx", tall ? (i > 1 ? 30 : 9) : at[i]); d.setAttribute("cy", tall ? at[i] : i > 1 ? 14 : svg.clientHeight - 12); });
    }
    lay(); new ResizeObserver(lay).observe(box);
    return function (dt) {
      t += dt; if (!at.length) return;
      var lead = still ? 1 : clamp((t - .5) / 4), a0 = at[0], z = tall ? box.offsetHeight : box.offsetWidth, x = a0 + (z - a0) * lead;
      job.style.strokeDashoffset = 1 - lead; own.style.strokeDashoffset = 1 - clamp((x - at[1]) / (z - at[1]));
      steps.forEach(function (s, i) { var on = lead > 0 && x >= at[i] - 1; s.classList.toggle("on", on); dots[i].classList.toggle("on", on); });
      drops.forEach(function (d, i) {
        d.t = (d.t + dt * .13) % 1; var p = i < 2 ? jobBg : ownBg, q = p.getPointAtLength(p.getTotalLength() * d.t);
        d.e.setAttribute("cx", q.x); d.e.setAttribute("cy", q.y); d.e.style.opacity = lead < 1 || still ? 0 : Math.min(1, d.t * 12, (1 - d.t) * 12);
      });
    };
  })();

  if (still) { slide.classList.add("live"); chain(4.5); line(0); new MutationObserver(function () { chain(0); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); return; }
  chain(0); line(0);
  var on = false, last = 0;
  function loop(now) { if (!on) return; var dt = Math.min(.05, (now - last) / 1000); last = now; chain(dt); line(dt); requestAnimationFrame(loop); }
  new IntersectionObserver(function (e) {
    var v = e[e.length - 1].isIntersecting; if (v) slide.classList.add("live");
    if (v && !on) { on = true; last = performance.now(); requestAnimationFrame(loop); } else if (!v) on = false;
  }, { threshold: .25 }).observe(slide);
})();
