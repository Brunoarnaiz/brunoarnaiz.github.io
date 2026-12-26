/* Work experience: a team passing work along until one person stops, and a timeline where one path branches off another. */
(function () {
  "use strict";
  var slide = document.getElementById("experience");
  if (!slide) return;
  var NS = "http://www.w3.org/2000/svg", still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function es() { return document.documentElement.lang === "es" ? 1 : 0; }
  function el(parent, tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; }
  function clamp(x) { return Math.min(1, Math.max(0, x)); }

  /* ── the network: everyone passes work on at the same beat; when one stops, the stop spreads ── */
  var net = (function () {
    var svg = document.getElementById("v-net"), note = document.getElementById("v-net-note");
    var AT = [[38, 110], [150, 48], [150, 172], [268, 26], [268, 110], [268, 194], [386, 62], [386, 158], [494, 26], [500, 110], [494, 194], [602, 110]];
    var TO = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [3, 6], [4, 6], [4, 7], [5, 7], [6, 8], [6, 9], [7, 9], [7, 10], [8, 11], [9, 11], [10, 11]];
    var HOP = .24, bad = 6, hops = [], clock = 0, failed = -1, beat = 0, said = "";
    var wires = TO.map(function (e) {
      var a = AT[e[0]], b = AT[e[1]], m = (a[0] + b[0]) / 2, d = "M" + a + "C" + m + " " + a[1] + " " + m + " " + b[1] + " " + b;
      return { e: e, base: el(svg, "path", { d: d, class: "wire" }) };
    });
    wires.forEach(function (w) { w.len = w.base.getTotalLength(); w.drops = [0, .5].map(function (o) { return { o: o, at: o, e: el(svg, "circle", { r: 5, class: "work" }) }; }); });
    var people = AT.map(function (p, i) {
      var g = el(svg, "g", { transform: "translate(" + p + ")", class: "person" }), inner = el(g, "g", {});
      el(inner, "circle", { r: 20, class: "disc" }); el(inner, "circle", { cy: -5.5, r: 5.2, class: "body" });
      el(inner, "path", { d: "M-10 11.5C-10 4 -5.5 1.8 0 1.8S10 4 10 11.5Z", class: "body" });
      g.addEventListener("click", function () { if (failed >= 0 && bad === i) recover(); else fail(i); });
      return { g: g, inner: inner };
    });
    function fail(i) {
      bad = i; failed = clock; hops = AT.map(function () { return 99; }); hops[i] = 0;
      for (var n = 0, changed = true; changed && n < 20; n++) { changed = false; TO.forEach(function (e) { [[0, 1], [1, 0]].forEach(function (k) { if (hops[e[k[0]]] + 1 < hops[e[k[1]]]) { hops[e[k[1]]] = hops[e[k[0]]] + 1; changed = true; } }); }); }
    }
    function recover() { failed = -1; clock = 0; beat = 0; }
    function draw(dt) {
      clock += dt;
      if (failed < 0 && clock > 5.2) { var n; do n = 1 + Math.floor(Math.random() * 10); while (n === bad); fail(n); }
      if (failed >= 0 && clock - failed > 4.6) recover();
      var since = failed < 0 ? -1 : clock - failed;
      beat += dt * .55;                                                                  // one shared beat: two pieces of work on every wire
      var half = (beat * 2) % 1, land = Math.max(0, 1 - Math.min(half, 1 - half) / .16);    // everybody hands over at the same moment
      people.forEach(function (p, i) {
        var out = since >= 0 && i === bad, stop = since >= hops[i] * HOP && since >= 0;
        p.g.classList.toggle("fail", out); p.g.classList.toggle("idle", stop && !out);
        p.inner.setAttribute("transform", out ? "translate(0 " + 5 * clamp(since * 4) + ") rotate(" + 24 * clamp(since * 4) + ")" : "scale(" + (stop || still ? 1 : 1 + .1 * land) + ")");
      });
      wires.forEach(function (w) {
        var stop = since >= 0 && since >= Math.min(hops[w.e[0]], hops[w.e[1]]) * HOP;
        w.base.classList.toggle("cut", stop);
        w.drops.forEach(function (d) {
          if (!stop) d.at = (beat + d.o) % 1;
          else { var to = Math.min(.74, Math.max(.26, d.at)); d.at += (to - d.at) * Math.min(1, dt * 8); }   // left hanging halfway
          var q = w.base.getPointAtLength(w.len * d.at); d.e.setAttribute("cx", q.x); d.e.setAttribute("cy", q.y); d.e.classList.toggle("stuck", stop);
        });
      });
      var L = es(), text = since >= 0 ? (L ? "Una persona falla y el flujo se rompe" : "One person stops and the flow breaks") : (L ? "Todos coordinados, el trabajo fluye. Pulsa a alguien" : "Everyone in sync, the work flows. Click on someone");
      if (text !== said) note.textContent = said = text;
    }
    return draw;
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

  if (still) { slide.classList.add("live"); net(.4); line(0); new MutationObserver(function () { net(0); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); return; }
  net(0); line(0);
  var on = false, last = 0;
  function loop(now) { if (!on) return; var dt = Math.min(.05, (now - last) / 1000); last = now; net(dt); line(dt); requestAnimationFrame(loop); }
  new IntersectionObserver(function (e) {
    var v = e[e.length - 1].isIntersecting; if (v) slide.classList.add("live");
    if (v && !on) { on = true; last = performance.now(); requestAnimationFrame(loop); } else if (!v) on = false;
  }, { threshold: .25 }).observe(slide);
})();
