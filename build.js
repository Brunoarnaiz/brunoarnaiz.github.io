/* Building: the student has one line to LITS; behind it LITS opens connections to its agents and to the tables of the database. */
(function () {
  "use strict";
  var slide = document.getElementById("lits");
  if (!slide) return;
  var NS = "http://www.w3.org/2000/svg", still = matchMedia("(prefers-reduced-motion: reduce)").matches, small = matchMedia("(max-width: 640px)");
  var svg = document.getElementById("v-db"), note = document.getElementById("v-db-note"), steps = [].slice.call(document.querySelectorAll("#v-steps li"));
  var AGENTS = [["Notes", "Apuntes"], ["Exercises", "Ejercicios"], ["Mock exams", "Simulacros"], ["Planner", "Plan"], ["Progress", "Progreso"]];
  var TABLES = [["Syllabus", "Temario"], ["Notes", "Apuntes"], ["Exercises", "Ejercicios"], ["Exams", "Exámenes"], ["Calendar", "Calendario"], ["Progress", "Progreso"]];
  var READS = [[0], [1], [0, 2], [5], [2, 3]], WRITES = [1, 2, 3, 4, 5];              // what each agent reads and where it writes
  var ASKS = [                                                                      // q: the student · a: LITS · who: agents it needs
    { q: [["I have an exam", "on Friday"], ["Tengo examen", "el viernes"]], a: [["Done: notes, a mock", "exam and a daily plan"], ["Listo: apuntes, simulacro", "y un plan por días"]], who: [0, 1, 2, 3, 4] },
    { q: [["What do I get", "wrong the most?"], ["¿En qué fallo", "más?"]], a: [["Derivatives. Here are", "more exercises"], ["En derivadas. Te dejo", "más ejercicios"]], who: [1, 4] },
    { q: [["Turn topic 3", "into notes"], ["Pásame el tema 3", "a apuntes"]], a: [["You have the notes,", "and time to study them"], ["Ya tienes los apuntes", "y hueco para estudiarlos"]], who: [0, 3] }
  ];
  var SAY = [["The student writes to LITS", "El alumno escribe a LITS"], ["LITS opens its connections", "LITS abre sus conexiones"], ["The agents read what they need", "Los agentes leen lo que necesitan"],
    ["They write the result", "Escriben el resultado"], ["Each table keeps who and when", "Cada tabla guarda quién y cuándo"], ["LITS puts it all together and replies", "LITS lo junta todo y responde"], ["One conversation, everything else behind it. Click to ask again", "Una sola conversación y todo lo demás detrás. Pulsa y pregunta otra cosa"]];
  var AT = [0, 1.9, 2.9, 4.7, 6.3, 7.4, 9, 13];                                       // when each of those moments starts
  var t = 0, ask = 0, said = "", lang = -1, agents, tables, wires, line, student, lits, said1, said2;

  function L() { return document.documentElement.lang === "es" ? 1 : 0; }
  function el(p, tag, a) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; }
  function clamp(x) { return Math.min(1, Math.max(0, x)); }
  function put(e, s) { if (e.textContent !== s) e.textContent = s; }

  function build() {
    svg.textContent = ""; lang = -1;
    var s = small.matches, S = s ? [200, 38] : [92, 135], C = s ? [200, 150] : [272, 135];
    svg.setAttribute("viewBox", s ? "0 0 400 390" : "0 0 720 270");
    var back = el(svg, "g", {}), over = el(svg, "g", {}), TW = s ? 62 : 118, TH = s ? 44 : 38;
    function ap(i) { return s ? [40 + 80 * i, 252] : [446, 22 + 53 * i]; }
    function tp(i) { return s ? [2 + 66.8 * i + TW / 2, 340 + TH / 2] : [598 + TW / 2, 1 + 46 * i + TH / 2]; }
    function wire(a, b, d) {
      var m = s ? (a[1] + b[1]) / 2 : (a[0] + b[0]) / 2;
      var p = el(back, "path", { d: d || (s ? "M" + a + "C" + a[0] + " " + m + " " + b[0] + " " + m + " " + b : "M" + a + "C" + m + " " + a[1] + " " + m + " " + b[1] + " " + b), class: "way", pathLength: 1 });
      return { p: p, len: p.getTotalLength(), dots: [0, 1].map(function () { return el(back, "circle", { r: 4, cx: -9, cy: -9 }); }) };
    }
    function tin(i) { var p = tp(i); return s ? [p[0], p[1] - TH / 2] : [p[0] - TW / 2, p[1]]; }
    line = wire(S, C, "M" + S + "L" + C); line.p.setAttribute("class", "way one");
    wires = { call: [], read: [], write: [], own: [] };
    AGENTS.forEach(function (_, i) {
      var p = ap(i), out = s ? [p[0], p[1] + 34] : [p[0] + 17, p[1]];
      wires.call.push(wire(C, p));
      wires.read.push(READS[i].map(function (r) { return wire(out, tin(r)); })); wires.write.push(wire(out, tin(WRITES[i])));
    });
    // LITS also looks at two tables by itself, around the agents
    wires.own = s ? [wire(0, 0, "M200 150C60 150 4 190 4 250C4 300 20 310 " + tin(0)), wire(0, 0, "M200 150C340 150 396 190 396 250C396 300 380 310 " + tin(5))]
      : [wire(0, 0, "M272 135C300 20 340 -4 420 -5S540 -4 " + tin(0)), wire(0, 0, "M272 135C300 250 340 274 420 275S540 276 " + tin(5))];

    student = el(over, "g", { transform: "translate(" + S + ")", class: "who" });
    el(student, "circle", { r: 24, class: "disc" }); el(student, "circle", { cy: -6.5, r: 6.2, class: "face" }); el(student, "path", { d: "M-12 14C-12 5 -6.5 2.4 0 2.4S12 5 12 14Z", class: "face" });
    student.name = s ? null : el(student, "text", { y: 42, class: "job-t" });
    lits = el(over, "g", { transform: "translate(" + C + ")", class: "hub" });
    el(lits, "circle", { r: 36, class: "halo" }); el(lits, "circle", { r: 36, class: "disc" }); el(lits, "text", { y: 7, class: "hub-t" }).textContent = "LITS";
    agents = AGENTS.map(function (a, i) {
      var p = ap(i), g = el(over, "g", { class: "bot", transform: "translate(" + p + ")" });
      el(g, "circle", { r: 17, class: "disc" });
      var f = el(g, "g", { transform: "scale(.74)" });
      el(f, "path", { d: "M0 -12V-8", class: "ant" }); el(f, "circle", { cy: -13, r: 2.2, class: "face" });
      el(f, "rect", { x: -11, y: -8, width: 22, height: 17, rx: 5, class: "face" }); el(f, "circle", { cx: -4.5, cy: 0, r: 2.1, class: "eye" }); el(f, "circle", { cx: 4.5, cy: 0, r: 2.1, class: "eye" });
      return { g: g, name: el(g, "text", { y: 30, class: "job-t" }) };
    });
    tables = TABLES.map(function (a, i) {
      var p = tp(i), g = el(over, "g", { class: "tab", transform: "translate(" + (p[0] - TW / 2) + " " + (p[1] - TH / 2) + ")" });
      el(g, "rect", { width: TW, height: TH, rx: 8, class: "box" });
      var x = s ? TW / 2 : 11, o = { g: g, name: el(g, "text", { x: x, y: s ? 18 : 16, class: "what" }), sign: el(g, "text", { x: x, y: s ? 35 : 31, class: "sign" }) };
      el(g, "rect", { x: s ? 10 : 11, y: s ? 29 : 25, width: s ? 42 : 62, height: 5, rx: 2.5, class: "bone" });
      return o;
    });
    function bubble(x, y, mine) {
      var g = el(over, "g", { transform: "translate(" + x + " " + y + ")", class: "say" + (mine ? "" : " back") }), w = s ? 160 : 172;
      el(g, "rect", { width: w, height: 44, rx: 13 }); return { g: g, l: [el(g, "text", { x: 13, y: 18.5 }), el(g, "text", { x: 13, y: 35 })] };
    }
    said1 = s ? bubble(4, 16, true) : bubble(6, 48, true); said2 = s ? bubble(236, 16) : bubble(6, 190);
  }

  // dots along a wire: x runs 0 to 1, back = towards its start
  function flow(w, x, back, kind) {
    w.dots.forEach(function (d, n) {
      var at = x * 1.35 - n * .3; if (at <= 0 || at >= 1) return;
      var q = w.p.getPointAtLength(w.len * (back ? 1 - at : at)); d.setAttribute("cx", q.x); d.setAttribute("cy", q.y); d.setAttribute("class", kind); d.style.opacity = 1;
    });
    if (x > 0 && x < 1) w.p.classList.add(kind);
  }
  function type(b, words, x) {
    var all = words[0].length + words[1].length, n = Math.round(all * clamp(x)); b.g.style.opacity = x > 0 ? 1 : 0;
    put(b.l[0], words[0].slice(0, n)); put(b.l[1], words[1].slice(0, Math.max(0, n - words[0].length)));
  }

  function draw(dt) {
    t += dt; if (t >= AT[7]) { t = 0; ask = (ask + 1) % ASKS.length; }
    var l = L(), A = ASKS[ask], ph = 0; while (t >= AT[ph + 1]) ph++;
    function part(i) { return clamp((t - AT[i]) / (AT[i + 1] - AT[i])); }
    if (l !== lang) { lang = l; agents.forEach(function (a, i) { put(a.name, AGENTS[i][l]); }); tables.forEach(function (a, i) { put(a.name, TABLES[i][l]); }); if (student.name) put(student.name, l ? "Alumno" : "Student"); }
    var fade = clamp((AT[7] - t) / .5), open = clamp((t - AT[1]) / .8), order = part(1), read = part(2), write = part(3), back = part(5);

    [].forEach.call(svg.querySelectorAll(".way"), function (p) { p.classList.remove("ask", "read", "write"); });
    [].forEach.call(svg.querySelectorAll("circle[cx]:not(.face):not(.eye)"), function (d) { d.style.opacity = 0; });
    function show(w, from) { w.p.style.strokeDashoffset = 1 - clamp((open - from) / .5); w.p.style.opacity = fade; }
    wires.call.forEach(function (w) { show(w, 0); }); wires.own.forEach(function (w) { show(w, .1); });
    wires.read.forEach(function (r, i) { r.forEach(function (w) { show(w, .5); }); show(wires.write[i], .5); });

    if (ph === 0) flow(line, clamp((t - 1.1) / .8), false, "ask");
    var gets = {}, puts = {};
    A.who.forEach(function (i) {
      flow(wires.call[i], order, false, "ask");
      wires.read[i].forEach(function (w, n) { flow(w, read, true, "read"); gets[READS[i][n]] = 1; });
      flow(wires.write[i], write, false, "write"); puts[WRITES[i]] = i;
      flow(wires.call[i], clamp(back * 2), true, "write");
    });
    wires.own.forEach(function (w, n) { flow(w, read, true, "read"); gets[n ? 5 : 0] = 1; });
    flow(line, clamp(back * 2 - 1), true, "write");

    student.classList.toggle("on", ph === 0 || ph === 6); lits.classList.toggle("on", t > 1.8 && fade === 1);
    agents.forEach(function (a, i) { a.g.classList.toggle("on", ph > 0 && fade === 1 && A.who.indexOf(i) >= 0); a.g.style.opacity = ph > 0 ? .3 + .7 * open * fade : .3; });
    tables.forEach(function (o, i) {
      var done = i in puts && t > AT[4], hit = i in puts && write > .55;
      o.g.style.opacity = ph > 0 ? .3 + .7 * open * fade : .3;
      o.g.classList.toggle("read", ph === 2 && i in gets); o.g.classList.toggle("write", hit && ph < 5); o.g.classList.toggle("signed", done);
      if (done) put(o.sign, small.matches ? "18:3" + (i + 1) : "18:3" + (i + 1) + " · " + AGENTS[puts[i]][l]);
    });
    type(said1, A.q[l], t / 1.1); type(said2, A.a[l], (t - AT[6]) / 1.1); if (fade < 1) { said1.g.style.opacity = said2.g.style.opacity = fade; }

    [read, write, part(4)].forEach(function (p, i) { steps[i].style.setProperty("--p", fade < 1 ? 0 : p); steps[i].classList.toggle("on", ph === i + 2 || (ph > 4 && fade === 1)); });
    var text = SAY[ph][l]; if (text !== said) note.textContent = said = text;
  }

  svg.parentNode.addEventListener("click", function () { ask = (ask + 1) % ASKS.length; t = still ? 11 : 0; draw(0); });
  build(); small.addEventListener("change", function () { build(); draw(0); });
  if (still) { t = 11; slide.classList.add("live"); draw(0); new MutationObserver(function () { draw(0); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); return; }
  draw(0);
  var on = false, last = 0;
  function loop(now) { if (!on) return; var dt = Math.min(.05, (now - last) / 1000); last = now; draw(dt); requestAnimationFrame(loop); }
  new IntersectionObserver(function (e) {
    var v = e[e.length - 1].isIntersecting; if (v) slide.classList.add("live");
    if (v && !on) { on = true; last = performance.now(); requestAnimationFrame(loop); } else if (!v) on = false;
  }, { threshold: .25 }).observe(slide);
})();
