/* How I build: the formula. Take a piece away and the result stops being an AI employee. */
(function () {
  "use strict";
  var slide = document.getElementById("how");
  if (!slide) return;
  var box = document.getElementById("v-sum"), pieces = [].slice.call(box.querySelectorAll("button")), result = document.getElementById("v-sum-r"), out = -1;
  var WITHOUT = [["an agent with no memory", "un agente sin memoria"], ["data nobody uses", "datos que nadie usa"], ["an agent you can’t trust", "un agente del que no te fías"]];
  var ALL = ["a real AI employee", "un empleado de IA de verdad"];
  function draw() {
    var l = document.documentElement.lang === "es" ? 1 : 0;
    pieces.forEach(function (p, i) { p.setAttribute("aria-pressed", i !== out); });
    box.classList.toggle("broken", out >= 0); result.textContent = (out < 0 ? ALL : WITHOUT[out])[l];
  }
  pieces.forEach(function (p, i) { p.addEventListener("click", function () { out = out === i ? -1 : i; draw(); }); });
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  draw();
  new IntersectionObserver(function (e) { slide.classList.toggle("live", e[e.length - 1].isIntersecting); }, { threshold: .25 }).observe(slide);
})();
