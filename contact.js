/* Contact: a message leaves through each channel in turn and gets an answer. Hovering a channel sends one through it. */
(function () {
  "use strict";
  var slide = document.getElementById("contact");
  if (!slide) return;
  var NS = "http://www.w3.org/2000/svg", still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var svg = document.getElementById("v-msg"), links = [].slice.call(slide.querySelectorAll(".ways a")), held = -1, now = 0, t = 0, TURN = 3.4, A = 40, B = 520, Y = 40;
  function el(p, tag, a) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; }
  function clamp(x) { return Math.min(1, Math.max(0, x)); }
  function ease(x) { x = clamp(x); return x * x * (3 - 2 * x); }
  el(svg, "path", { d: "M" + A + " " + Y + "H" + B, class: "wire" });
  function person(x) {
    var g = el(svg, "g", { transform: "translate(" + x + " " + Y + ")", class: "who" }); el(g, "circle", { r: 27, class: "disc" });
    el(g, "circle", { cy: -7, r: 7, class: "body" }); el(g, "path", { d: "M-13.5 15.5C-13.5 5.5 -7 2.5 0 2.5S13.5 5.5 13.5 15.5Z", class: "body" }); return { g: g, name: el(svg, "text", { x: x, y: 88 }) };
  }
  function letter(k) { var g = el(svg, "g", { class: "mail " + k }); el(g, "rect", { x: -17, y: -12, width: 34, height: 24, rx: 5 }); el(g, "path", { d: k === "ask" ? "M-12 -7L0 3L12 -7" : "M-6 0L-1.5 4.5L7 -5" }); return g; }
  var you = person(A), me = person(B), ask = letter("ask"), answer = letter("answer");
  function place(g, x, from, to) { g.style.opacity = x > 0 && x < 1 ? 1 : 0; g.setAttribute("transform", "translate(" + (from + (to - from) * ease(x)) + " " + Y + ")"); }
  function draw(dt) {
    t += dt; if (t >= TURN) { t = 0; now = held >= 0 ? held : (now + 1) % links.length; }
    you.name.textContent = document.documentElement.lang === "es" ? "Tú" : "You"; me.name.textContent = "Bruno";
    place(ask, t / 1.2, A + 46, B - 46); place(answer, (t - 1.7) / 1.2, B - 46, A + 46);
    me.g.classList.toggle("on", still || (t > 1.1 && t < 2)); you.g.classList.toggle("on", t > 2.8);
    links.forEach(function (a, i) { a.classList.toggle("on", !still && i === now && t < 3.1); });
  }
  links.forEach(function (a, i) {
    function go() { held = now = i; t = 0; } function leave() { held = -1; }
    a.addEventListener("mouseenter", go); a.addEventListener("focus", go); a.addEventListener("mouseleave", leave); a.addEventListener("blur", leave);
  });
  draw(0);
  if (still) { slide.classList.add("live"); new MutationObserver(function () { draw(0); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); return; }
  var on = false, last = 0;
  function loop(ms) { if (!on) return; var dt = Math.min(.05, (ms - last) / 1000); last = ms; draw(dt); requestAnimationFrame(loop); }
  new IntersectionObserver(function (e) {
    var v = e[e.length - 1].isIntersecting; if (v) slide.classList.add("live");
    if (v && !on) { on = true; last = performance.now(); requestAnimationFrame(loop); } else if (!v) on = false;
  }, { threshold: .25 }).observe(slide);
})();
