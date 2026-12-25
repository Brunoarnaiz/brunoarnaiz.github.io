/* One gesture = one screen (wheel, keys, swipe). A slide taller than the window scrolls
   normally inside and only jumps at its edges. With reduced motion the page scrolls natively. */
(function () {
  "use strict";
  var root = document.documentElement;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var els = Array.prototype.slice.call(document.querySelectorAll("[data-slide]"));
  var touch = matchMedia("(pointer: coarse)").matches;
  if (els.length < 2) return;
  root.classList.add("slides");

  var MELT = 1500, STEP = 850, trip = null;
  function melting() { return root.classList.contains("melt"); }
  function max() { return root.scrollHeight - window.innerHeight; }
  // every slide as a [start, end] scroll range (start === end when it fits)
  function ranges() {
    var y = window.scrollY, vh = window.innerHeight, m = max();
    return els.map(function (el, i) {
      if (!i) return { a: 0, b: melting() ? 0 : Math.max(0, el.offsetHeight - vh) };
      var r = el.getBoundingClientRect(), a = Math.min(m, Math.round(r.top + y));
      var b = i === els.length - 1 ? m : Math.round(r.bottom + y - vh);
      return { a: a, b: b - a > 8 ? Math.min(m, b) : a };
    });
  }
  function go(to, ms) {
    var from = window.scrollY, t0 = performance.now(), my = {};
    if (Math.abs(to - from) < 1) return;
    trip = my;
    (function step(now) {
      if (trip !== my) return;
      var u = Math.min(1, Math.max(0, (now - t0) / ms)), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      window.scrollTo(0, from + (to - from) * e);
      if (u < 1) requestAnimationFrame(step); else trip = null;
    })(t0);
  }
  // returns true when the gesture is ours; false lets the browser scroll inside the slide
  function gesture(dir) {
    var y = window.scrollY, rs = ranges(), i;
    if (dir > 0) {
      for (i = 0; i < rs.length; i++) {
        if (y < rs[i].a - 2) { go(rs[i].a, i === 1 && melting() ? MELT : STEP); return true; }
        if (y < rs[i].b - 2) return false;
      }
      return true;
    }
    for (i = rs.length - 1; i >= 0; i--) {
      if (y > rs[i].b + 2) { go(rs[i].b, i === 0 && melting() ? MELT : STEP); return true; }
      if (y > rs[i].a + 2) return false;
    }
    return true;
  }

  /* wheel: the inertia tail of a trackpad doesn't count as another gesture */
  var last = 0;
  window.addEventListener("wheel", function (e) {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    var now = performance.now();
    if (trip || (last && now - last < 140)) { last = now; e.preventDefault(); return; }
    last = 0;
    if (Math.abs(e.deltaY) <= 3) return;
    if (gesture(Math.sign(e.deltaY))) { last = now; e.preventDefault(); return; }
    // inside a tall slide: stop at its edge instead of running into the next one
    var to = window.scrollY + e.deltaY * (e.deltaMode ? 40 : 1);
    ranges().some(function (r) {
      if (window.scrollY < r.a - 2 || window.scrollY > r.b + 2) return false;
      if (to > r.b || to < r.a) { last = now; e.preventDefault(); go(to > r.b ? r.b : r.a, 260); }
      return true;
    });
  }, { passive: false });

  window.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Home" || e.key === "End") { e.preventDefault(); go(e.key === "Home" ? 0 : ranges().pop().a, STEP); return; }
    if (e.key === " " && e.target.closest("button,a")) return;
    var dir = { ArrowDown: 1, PageDown: 1, " ": e.shiftKey ? -1 : 1, ArrowUp: -1, PageUp: -1 }[e.key];
    if (dir && (trip || gesture(dir))) e.preventDefault();
  });

  /* touch: a swipe that starts at the edge of a slide changes slide; inside a tall one it scrolls */
  function atEdge(dir) {
    var y = window.scrollY;
    return !ranges().some(function (r) { return dir > 0 ? y >= r.a - 2 && y < r.b - 2 : y > r.a + 2 && y <= r.b + 2; });
  }
  var finger = null, touching = false;
  window.addEventListener("touchstart", function (e) {
    touching = true;
    finger = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, own: null, done: false } : null;
  }, { passive: true });
  window.addEventListener("touchmove", function (e) {
    if (!finger || e.touches.length > 1) return;
    var dy = finger.y - e.touches[0].clientY, dx = finger.x - e.touches[0].clientX;
    if (finger.own === null && (dx || dy)) finger.own = !!trip || (Math.abs(dy) >= Math.abs(dx) && atEdge(Math.sign(dy)));
    if (!finger.own) return;
    if (e.cancelable) e.preventDefault();
    if (!trip && !finger.done && Math.abs(dy) > 24) finger.done = gesture(Math.sign(dy));
  }, { passive: false });
  function lift(e) { touching = e.touches.length > 0; if (!touching) finger = null; }
  window.addEventListener("touchend", lift); window.addEventListener("touchcancel", lift);

  /* left halfway (scrollbar, inertia): settle on the nearest slide */
  var idle = 0, current = 0;
  window.addEventListener("scroll", function () {
    clearTimeout(idle);
    idle = setTimeout(function () {
      if (trip || touching) return;
      var y = window.scrollY, rs = ranges(), best = null;
      rs.forEach(function (r, i) {
        var to = Math.min(r.b, Math.max(r.a, y)), d = Math.abs(to - y);
        if (!best || d < best.d) best = { d: d, to: to, i: i };
      });
      current = best.i;
      if (best.d > 2) go(best.to, 600);
    }, 200);
  }, { passive: true });
  var wait = 0, width = window.innerWidth;
  window.addEventListener("resize", function () {
    if (touch && window.innerWidth === width) return;       // URL bar showing or hiding
    width = window.innerWidth; clearTimeout(wait);
    wait = setTimeout(function () { trip = null; window.scrollTo(0, ranges()[current].a); }, 180);
  });

  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || a.classList.contains("skip") || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var el = document.getElementById(a.getAttribute("href").slice(1)), i = els.indexOf(el);
    if (i < 0) return;
    e.preventDefault();
    var to = ranges()[i].a;
    go(to, melting() && window.scrollY < 2 && i === 1 ? MELT : 1100);
    history.replaceState(null, "", i ? a.getAttribute("href") : location.pathname + location.search);
  });
})();
