/* What about me: real questions Bruno has asked, typed one after another. A click asks the next one. */
(function () {
  "use strict";
  var slide = document.getElementById("me"), card = document.getElementById("v-ask"), log = document.getElementById("v-ask-log");
  if (!slide || !log) return;
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches, KEEP = 7;
  var ASKED = [
    ["What exactly is an IFC file?", "¿Qué es exactamente un archivo IFC?"],
    ["Can I build a GPT from scratch?", "¿Puedo construir un GPT desde cero?"],
    ["What is the Riemann hypothesis about?", "¿De qué va la hipótesis de Riemann?"],
    ["Is this how a senior engineer would do it?", "¿Es así como lo haría un ingeniero senior?"],
    ["What is P vs NP?", "¿Qué es P vs NP?"],
    ["Why two tables and not just one?", "¿Por qué dos tablas y no solo una?"],
    ["How much does an H100 cost?", "¿Cuánto cuesta una H100?"],
    ["Is sharding the same as splitting databases?", "¿El sharding es separar bases de datos?"],
    ["Why is Azure so expensive?", "¿Por qué Azure es tan caro?"]
  ];
  function es() { return document.documentElement.lang === "es" ? 1 : 0; }
  var i = 0, text = "", shown = 0, wait = .5, bubble = null, was = es();

  function add(full) {
    bubble = document.createElement("li"); text = ASKED[i % ASKED.length][es()]; i++; shown = 0;
    var ghost = document.createElement("span"), ink = document.createElement("b");   // the ghost keeps the final size, so nothing jumps
    ghost.textContent = text; bubble.appendChild(ghost); bubble.appendChild(ink); log.appendChild(bubble);
    while (log.children.length > KEEP) log.removeChild(log.firstChild);
    if (full) finish();
  }
  function finish() { shown = text.length; bubble.lastChild.textContent = text; bubble.className = "said"; }
  function fill() { log.textContent = ""; for (var n = 0; n < KEEP - 1; n++) add(true); }

  new MutationObserver(function () { if (es() !== was) { was = es(); i = Math.max(0, i - (KEEP - 1)); fill(); } })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  card.addEventListener("click", function () { if (bubble && shown < text.length) finish(); else add(still); wait = 1.6; });
  if (still) { fill(); slide.classList.add("live"); return; }

  function step(dt) {
    if (bubble && shown < text.length) {
      shown = Math.min(text.length, shown + dt * 26); bubble.lastChild.textContent = text.slice(0, Math.floor(shown));
      if (shown >= text.length) { finish(); wait = 1.6; }
    } else if ((wait -= dt) <= 0) add(false);
  }
  fill();
  var on = false, last = 0;
  function loop(t) { if (!on) return; step(Math.min(.05, (t - last) / 1000)); last = t; requestAnimationFrame(loop); }
  new IntersectionObserver(function (e) {
    var v = e[e.length - 1].isIntersecting; if (v) slide.classList.add("live");
    if (v && !on) { on = true; last = performance.now(); requestAnimationFrame(loop); } else if (!v) on = false;
  }, { threshold: .25 }).observe(slide);
})();
