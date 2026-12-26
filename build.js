/* Building: agents that only meet in the database. Each one reads a row, writes the next one and signs it. */
(function () {
  "use strict";
  var slide = document.getElementById("lits");
  if (!slide) return;
  var NS = "http://www.w3.org/2000/svg", still = matchMedia("(prefers-reduced-motion: reduce)").matches, small = matchMedia("(max-width: 640px)");
  var svg = document.getElementById("v-db"), note = document.getElementById("v-db-note"), steps = [].slice.call(document.querySelectorAll("#v-steps li"));
  var HEAD = [["Data", "Datos"], ["Written by", "Escrito por"], ["At", "Hora"]];
  var ROWS = [
    { what: ["Topic 3, slides", "Tema 3, diapositivas"], by: ["Teacher", "Profesor"], at: "18:30" },
    { what: ["Topic 3, notes", "Tema 3, apuntes"], by: ["Notes agent", "Ag. apuntes"], at: "18:32" },
    { what: ["Topic 3, exercises", "Tema 3, ejercicios"], by: ["Exercise agent", "Ag. ejercicios"], at: "18:35" },
    { what: ["Topic 3, progress", "Tema 3, progreso"], by: ["Progress agent", "Ag. progreso"], at: "18:41" }
  ];
  var AGENTS = [["Notes", "Apuntes"], ["Exercises", "Ejercicios"], ["Progress", "Progreso"]];
  var SAY = [
    [["The notes agent reads the slides", "El agente de apuntes lee las diapositivas"], ["It writes the notes", "Escribe los apuntes"]],
    [["The exercise agent reads those notes", "El de ejercicios lee esos apuntes"], ["It writes the exercises", "Escribe los ejercicios"]],
    [["The progress agent reads the exercises", "El de progreso lee los ejercicios"], ["It writes how the topic is going", "Escribe cómo va el tema"]]
  ];
  var SIGN = ["And it signs its row", "Y firma su fila"], END = ["They coordinate through the database. Click on an agent", "Se coordinan a través de la base de datos. Pulsa un agente"];
  var READ = 1.6, THINK = 2.1, WRITE = 3.5, TURN = 4.6, HOLD = 4, t = 0, rows, agents, heads, said = "", W, lang = -1;

  function L() { return document.documentElement.lang === "es" ? 1 : 0; }
  function el(p, tag, a) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; }
  function clamp(x) { return Math.min(1, Math.max(0, x)); }
  function put(e, s) { if (e.textContent !== s) e.textContent = s; }

  function build() {
    svg.textContent = ""; lang = -1;
    var s = small.matches, cols = s ? [14, 160] : [18, 206, 352], ax = s ? 356 : 566; W = s ? 270 : 420;
    svg.setAttribute("viewBox", s ? "0 0 400 262" : "0 0 620 262");
    heads = cols.map(function (x) { return el(svg, "text", { x: x, y: 16, class: "head" }); });
    var wires = el(svg, "g", {});
    rows = ROWS.map(function (r, i) {
      var y = 30 + i * 59, g = el(svg, "g", { class: "row" });
      el(g, "rect", { x: 1, y: y, width: W, height: 48, rx: 11 });
      return { g: g, y: y + 24, cells: cols.map(function (x, c) { return el(g, "text", { x: x, y: y + 29, class: c ? "sign" : "what" }); }) };
    });
    agents = AGENTS.map(function (a, i) {
      var y = 52 + i * 78, g = el(svg, "g", { class: "bot", transform: "translate(" + ax + " " + y + ")" });
      el(g, "rect", { x: -44, y: -32, width: 88, height: 76, fill: "transparent" });
      el(g, "circle", { r: 23, class: "disc" }); var ring = el(g, "circle", { r: 23, class: "ring", pathLength: 1 });
      el(g, "path", { d: "M0 -12V-8", class: "ant" }); el(g, "circle", { cy: -13, r: 2.2, class: "face" });
      el(g, "rect", { x: -11, y: -8, width: 22, height: 17, rx: 5, class: "face" }); el(g, "circle", { cx: -4.5, cy: 0, r: 2.1, class: "eye" }); el(g, "circle", { cx: 4.5, cy: 0, r: 2.1, class: "eye" });
      g.addEventListener("click", function () { t = i * TURN; if (still) { t = (i + 1) * TURN - .01; draw(0); } });
      function wire(row) { var x0 = W + 2, x1 = ax - 25, m = (x0 + x1) / 2; return el(wires, "path", { d: "M" + x0 + " " + rows[row].y + "C" + m + " " + rows[row].y + " " + m + " " + y + " " + x1 + " " + y, class: "way" }); }
      var o = { g: g, ring: ring, name: el(g, "text", { y: 40, class: "job-t" }), from: wire(i), to: wire(i + 1) };
      o.drops = [0, 1, 2].map(function () { return el(wires, "circle", { r: 4.5 }); });
      return o;
    });
  }

  function draw(dt) {
    t = (t + dt) % (3 * TURN + HOLD);
    var l = L(), k = Math.floor(t / TURN), u = t - k * TURN, end = k > 2, phase = end ? -1 : u < THINK ? 0 : u < WRITE ? 1 : 2;
    if (l !== lang) { lang = l; heads.forEach(function (h, i) { put(h, HEAD[i][l]); }); agents.forEach(function (a, i) { put(a.name, AGENTS[i][l]); }); }
    rows.forEach(function (r, i) {
      var full = i <= k || end, now = !end && i === k + 1, typed = full ? 1 : now ? clamp((u - THINK - .35) / 1) : 0, word = ROWS[i].what[l];
      put(r.cells[0], word.slice(0, Math.round(word.length * typed)));
      put(r.cells[1], ROWS[i].by[l]); if (r.cells[2]) put(r.cells[2], ROWS[i].at);
      r.cells.slice(1).forEach(function (c) { c.classList.toggle("on", full || (now && phase === 2)); });
      r.g.classList.toggle("empty", !full && !(now && phase > 0)); r.g.classList.toggle("read", !end && i === k && phase === 0); r.g.classList.toggle("write", now && phase > 0);
      r.g.classList.toggle("signed", now && phase === 2);
    });
    agents.forEach(function (a, i) {
      var me = i === k, p = me && phase === 0 ? a.from : a.to, len = p.getTotalLength(), go = me && phase === 0 ? u / READ : (u - THINK) / (WRITE - THINK);
      a.g.classList.toggle("on", me || end); a.from.classList.toggle("read", me && phase === 0); a.to.classList.toggle("write", me && phase === 1);
      a.ring.style.strokeDashoffset = me ? 1 - clamp(u / THINK) : 1;
      a.drops.forEach(function (d, n) {
        var x = go * 1.5 - n * .25, show = me && phase < 2 && x > 0 && x < 1; d.style.opacity = show ? 1 : 0; if (!show) return;
        var q = p.getPointAtLength(len * (phase ? 1 - x : x)); d.setAttribute("cx", q.x); d.setAttribute("cy", q.y); d.setAttribute("class", phase ? "d-write" : "d-read");
      });
    });
    var part = [clamp(u / THINK), clamp((u - THINK) / (WRITE - THINK)), clamp((u - WRITE) / (TURN - WRITE - .15))];
    steps.forEach(function (s, i) { s.classList.toggle("on", end || i === phase); s.style.setProperty("--p", end ? 1 : part[i]); });
    var text = end ? END[l] : phase === 2 ? SIGN[l] : SAY[k][phase][l];
    if (text !== said) note.textContent = said = text;
  }

  build(); small.addEventListener("change", function () { build(); draw(0); });
  if (still) { t = 3 * TURN + .1; slide.classList.add("live"); draw(0); new MutationObserver(function () { draw(0); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); return; }
  draw(0);
  var on = false, last = 0;
  function loop(now) { if (!on) return; var dt = Math.min(.05, (now - last) / 1000); last = now; draw(dt); requestAnimationFrame(loop); }
  new IntersectionObserver(function (e) {
    var v = e[e.length - 1].isIntersecting; if (v) slide.classList.add("live");
    if (v && !on) { on = true; last = performance.now(); requestAnimationFrame(loop); } else if (!v) on = false;
  }, { threshold: .25 }).observe(slide);
})();
