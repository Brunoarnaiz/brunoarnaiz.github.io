/* Data engineering slide: one small live drawing per card.
   Everything runs from a single loop, only while the slide is on screen. */
(function () {
  "use strict";
  var slide = document.getElementById("data");
  if (!slide) return;
  var NS = "http://www.w3.org/2000/svg", still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var es = function () { return document.documentElement.lang === "es"; };
  var $ = function (id) { return document.getElementById(id); };
  function el(parent, tag, attrs, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    parent.appendChild(e); return e;
  }
  function clamp(x) { return Math.min(1, Math.max(0, x)); }
  function ease(x) { x = clamp(x); return x * x * (3 - 2 * x); }
  function gauss() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.2832 * Math.random()); }

  /* ── 1. binary search tree: it builds itself, then finds the number you click ── */
  var tree = (function () {
    var svg = $("v-tree"), note = $("v-tree-note"), nodes, queue, timer = 0, picked = false;
    var W = 420, X = function (i, d) { return ((i - (1 << d) + 1.5) / (1 << d)) * W; }, Y = function (d) { return 30 + d * 66; };
    function depth(i) { return Math.floor(Math.log2(i + 1)); }
    function build() {
      svg.textContent = ""; nodes = []; queue = []; picked = false;
      var edges = el(svg, "g", {}), dots = el(svg, "g", {}), vals = [], v = 3;
      for (var n = 0; n < 15; n++) { v += 2 + Math.floor(Math.random() * 8); vals.push(v); }
      (function place(i, lo, hi) {                        // balanced slots, so the drawing always fits
        if (i > 14) return;
        var mid = (lo + hi) >> 1; nodes[i] = { v: vals[mid] };
        place(2 * i + 1, lo, mid - 1); place(2 * i + 2, mid + 1, hi);
      })(0, 0, 14);
      nodes.forEach(function (node, i) {
        var d = depth(i), x = X(i, d), y = Y(d), up = (i - 1) >> 1;
        if (i) node.edge = el(edges, "line", { x1: X(up, d - 1), y1: Y(d - 1), x2: x, y2: y, pathLength: 1, class: "edge" });
        var g = node.g = el(dots, "g", { class: "node", transform: "translate(" + x + " " + y + ")", tabindex: -1 });
        var inner = el(g, "g", { class: "pop" });
        el(inner, "circle", { r: 17 }); el(inner, "text", { y: 4.5 }, node.v);
        g.addEventListener("click", function () { if (node.on) { picked = true; find(i); } });
        queue.push(function () { show(i); });
      });
    }
    function show(i) { nodes[i].on = true; nodes[i].g.classList.add("on"); if (nodes[i].edge) nodes[i].edge.classList.add("on"); }
    function find(i) {
      var path = [], j = i, goal = nodes[i].v; for (;;) { path.unshift(j); if (!j) break; j = (j - 1) >> 1; }
      nodes.forEach(function (n) { n.g.classList.remove("path", "hit"); if (n.edge) n.edge.classList.remove("path"); });
      queue = path.map(function (p, s) {
        return function () {
          var n = nodes[p]; n.g.classList.add("path"); if (n.edge) n.edge.classList.add("path");
          if (p === i) { n.g.classList.add("hit"); note.textContent = goal + (es() ? ", encontrado en " : ", found in ") + (s + 1) + (s ? (es() ? " pasos" : " steps") : (es() ? " paso" : " step")); }
          else note.textContent = goal + (goal < n.v ? " < " + n.v + (es() ? ", a la izquierda" : ", go left") : " > " + n.v + (es() ? ", a la derecha" : ", go right"));
        };
      });
      timer = 0;
      if (still) { queue.forEach(function (f) { f(); }); queue = []; }
    }
    build();
    if (still) { queue.forEach(function (f) { f(); }); queue = []; }
    return function (dt) {
      timer -= dt; if (timer > 0) return;
      if (queue.length) { queue.shift()(); timer = nodes[14].on ? .62 : .13; if (!queue.length) timer = picked ? 5 : 2.4; }
      else { picked = false; find(7 + Math.floor(Math.random() * 8)); }
    };
  })();

  /* ── 2. bell curve: a result lands in the middle (chance) or in the tails (real) ── */
  var bell = (function () {
    var svg = $("v-bell"), B = 92, f = function (x) { return B - 78 * Math.exp(-x * x / 2); }, sx = function (x) { return 150 + x * 42; };
    function area(a, b) { var d = "M" + sx(a) + " " + B, x; for (x = a; x <= b + .001; x += .1) d += "L" + sx(x).toFixed(1) + " " + f(x).toFixed(1); return d + "L" + sx(b) + " " + B + "Z"; }
    el(svg, "path", { d: area(-3.4, -1.7), class: "tail" }); el(svg, "path", { d: area(1.7, 3.4), class: "tail" });
    el(svg, "path", { d: area(-3.4, 3.4), class: "ln" });
    var trail = el(svg, "g", {}), dot = el(svg, "circle", { r: 5.5, class: "dot" }), tag = el(svg, "text", { y: 12, class: "tag" });
    var t = 9, x = 0, turn = 0;
    function next() {
      if (turn) { el(trail, "circle", { cx: sx(x), cy: B, r: 2.6, class: "past" }); if (trail.childNodes.length > 14) trail.removeChild(trail.firstChild); }
      turn++; t = 0; x = turn % 3 === 0 ? (Math.random() < .5 ? -1 : 1) * (1.95 + Math.random() * .7) : Math.max(-1.4, Math.min(1.4, gauss() * .8));
    }
    next();
    return function (dt) {
      t += dt; if (t > 2.3) next();
      var u = clamp(t / .7), real = Math.abs(x) > 1.7;
      dot.setAttribute("cx", sx(x)); dot.setAttribute("cy", 8 + (B - 8) * u * u);
      dot.classList.toggle("hit", u >= 1 && real);
      tag.setAttribute("x", Math.max(34, Math.min(266, sx(x)))); tag.setAttribute("y", real ? 58 : 74);
      tag.style.opacity = u >= 1 ? 1 : 0; tag.textContent = real ? "real" : (es() ? "casualidad" : "chance");
      tag.setAttribute("class", "tag" + (real ? " hit" : ""));
    };
  })();

  /* ── 3. a line that learns the points and then predicts the next one ── */
  var fit = (function () {
    var svg = $("v-fit"), pts, a, b, g, line, guess, drop, t = 99;
    el(svg, "path", { d: "M10 6V98H292", class: "axis" }); g = el(svg, "g", {});
    line = el(svg, "line", { class: "ln" }); drop = el(svg, "line", { class: "dash" }); guess = el(svg, "circle", { r: 6, class: "dot hit" });
    function next() {
      t = 0; g.textContent = ""; pts = [];
      var m = -.16 - Math.random() * .1, c = 84 - Math.random() * 10, sx = 0, sy = 0, xy = 0, xx = 0, n = 13;
      for (var i = 0; i < n; i++) { var x = 22 + i * 16 + Math.random() * 8, y = c + m * x + gauss() * 7; y = Math.max(8, Math.min(94, y)); sx += x; sy += y; xy += x * y; xx += x * x; pts.push(el(g, "circle", { cx: x, cy: y, r: 3.4, class: "pt" })); }
      a = (n * xy - sx * sy) / (n * xx - sx * sx); b = (sy - a * sx) / n;
    }
    next();
    return function (dt) {
      t += dt; if (t > 6.5) next();
      pts.forEach(function (p, i) { p.style.opacity = ease((t - i * .05) * 5); });
      var u = clamp((t - 1) / 1.6), k = 1 - Math.exp(-5 * u) * Math.cos(u * 11);   // overshoots, then settles
      var A = a * k, B0 = 52 + (b - 52) * k; line.style.opacity = ease((t - .8) * 4);
      line.setAttribute("x1", 14); line.setAttribute("y1", A * 14 + B0); line.setAttribute("x2", 284); line.setAttribute("y2", A * 284 + B0);
      var s = ease((t - 3) * 2.5), Y = a * 268 + b;
      guess.setAttribute("cx", 268); guess.setAttribute("cy", Y); guess.setAttribute("r", 6 * s);
      drop.setAttribute("x1", 268); drop.setAttribute("x2", 268); drop.setAttribute("y1", 98); drop.setAttribute("y2", 98 + (Y - 98) * s);
    };
  })();

  /* ── 4. data flowing from its sources into one database, and out to an agent ── */
  var flow = (function () {
    var svg = $("v-flow"), paths = [], drops = [], pulse = 0;
    ["M52 18C100 18 96 52 130 52", "M52 52H130", "M52 86C100 86 96 52 130 52", "M178 52H238"].forEach(function (d) { paths.push(el(svg, "path", { d: d, class: "pipe" })); });
    for (var i = 0; i < 9; i++) drops.push({ e: el(svg, "circle", { r: 3.4, class: "drop" }), p: i % 3, t: -i * .32 });
    [18, 52, 86].forEach(function (y) { el(svg, "rect", { x: 12, y: y - 10, width: 40, height: 20, rx: 6, class: "src" }); });
    var db = el(svg, "g", { class: "db" });
    el(db, "path", { d: "M130 30v44a24 8 0 0 0 48 0v-44" }); el(db, "path", { d: "M130 45a24 8 0 0 0 48 0M130 60a24 8 0 0 0 48 0", class: "thin" }); var top = el(db, "ellipse", { cx: 154, cy: 30, rx: 24, ry: 8, class: "top" });
    el(svg, "circle", { cx: 260, cy: 52, r: 22, class: "agent" }); el(svg, "text", { x: 260, y: 56, class: "agent-t" }, "agent");
    return function (dt) {
      pulse = Math.max(0, pulse - dt * 3);
      drops.forEach(function (d) {
        d.t += dt * .75;
        if (d.t >= 1 && d.p < 3) { d.p = 3; d.t = 0; pulse = 1; } else if (d.t >= 1) { d.p = Math.floor(Math.random() * 3); d.t = -Math.random() * .9; }
        var q = paths[d.p], at = q.getPointAtLength(q.getTotalLength() * clamp(d.t));
        d.e.setAttribute("cx", at.x); d.e.setAttribute("cy", at.y); d.e.style.opacity = d.t < 0 ? 0 : 1;
        d.e.classList.toggle("clean", d.p === 3);
      });
      top.setAttribute("ry", 8 + pulse * 1.6);
    };
  })();

  var all = [tree, bell, fit, flow];
  if (still) { for (var i = 0; i < 40; i++) [bell, fit, flow].forEach(function (f) { f(.05); }); for (i = 0; i < 50; i++) fit(.05); slide.classList.add("live"); return; }
  var on = false, last = 0;
  function loop(now) {
    if (!on) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    all.forEach(function (f) { f(dt); }); requestAnimationFrame(loop);
  }
  new IntersectionObserver(function (e) {
    var v = e[e.length - 1].isIntersecting; if (v) slide.classList.add("live");
    if (v && !on) { on = true; last = performance.now(); requestAnimationFrame(loop); } else if (!v) on = false;
  }, { threshold: .25 }).observe(slide);
})();
