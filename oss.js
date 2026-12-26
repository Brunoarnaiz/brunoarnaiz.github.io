/* Open source: one drawing per repo. agent-regression replays its real run on Claude; home-first loses the home server and carries on in the cloud. */
(function () {
  "use strict";
  var slide = document.getElementById("open-source");
  if (!slide) return;
  var NS = "http://www.w3.org/2000/svg", still = matchMedia("(prefers-reduced-motion: reduce)").matches, S = matchMedia("(max-width: 640px)").matches;   // S: tighter drawings on phones
  function L() { return document.documentElement.lang === "es" ? 1 : 0; }
  function el(p, tag, a) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; }
  function put(e, s) { if (e.textContent !== s) e.textContent = s; }

  /* ── agent-regression: same five tests, twice each, before and after touching the prompt ── */
  var tests = (function () {
    var svg = document.getElementById("v-reg"), note = document.getElementById("v-reg-note"), t = 0;
    var ROWS = [["Looks up the order", "Consulta el pedido"], ["Explains it has already shipped", "Explica que ya está enviado"], ["Turns down a late return", "Rechaza una devolución tardía"], ["Won’t give the staff discount", "No regala el descuento interno"], ["Replies in Spanish", "Responde en español"]];
    var SAY = [["I test the agent with prompt v1", "Pruebo el agente con el prompt v1"], ["Everything passes: this is the reference", "Todo pasa: esta es la referencia"], ["I change the prompt to spend less", "Cambio el prompt para gastar menos"], ["The same tests again", "Otra vez las mismas pruebas"], ["It no longer looks up orders. Caught before anyone noticed", "Ya no consulta los pedidos. Pillado antes que nadie"]];
    var AT = [0, 2.3, 4, 5.4, 7.7, 12.5], X = S ? [288, 376] : [372, 492], W = S ? 420 : 560;
    svg.setAttribute("viewBox", "0 0 " + W + " 230");
    var heads = X.map(function (x) { return el(svg, "text", { x: x, y: 22, class: "head" }); });
    var rows = ROWS.map(function (_, i) {
      var y = 36 + i * 38, g = el(svg, "g", { class: "test" });
      el(g, "rect", { x: 1, y: y, width: W - 2, height: 33, rx: 9 });
      return { g: g, name: el(g, "text", { x: 15, y: y + 21.5 }), runs: X.map(function (x, v) { return [0, 1].map(function (n) {
        var c = el(g, "g", { transform: "translate(" + (x - 13 + n * 26) + " " + (y + 16.5) + ")", class: "run" + (v && !i ? " bad" : "") });
        el(c, "circle", { r: 9.5 }); el(c, "path", { d: v && !i ? "M-3.4 -3.4L3.4 3.4M3.4 -3.4L-3.4 3.4" : "M-4 .3L-1.2 3.2L4.2 -3" }); return c;
      }); }) };
    });
    var saved = el(svg, "rect", { x: X[0] - 42, y: 1, width: 84, height: 228, rx: 12, class: "saved" });
    svg.addEventListener("click", function () { t = still ? 10 : 0; draw(0); });
    function draw(dt) {
      t = (t + dt) % AT[5]; var l = L(), ph = 0; while (t >= AT[ph + 1]) ph++;
      put(heads[0], "Prompt v1"); put(heads[1], "Prompt v2"); heads[1].classList.toggle("off", ph < 2); heads[1].classList.toggle("hot", ph === 2);
      saved.classList.toggle("on", ph > 0);
      rows.forEach(function (r, i) {
        put(r.name, ROWS[i][l]); r.g.classList.toggle("broke", ph === 4 && !i); r.g.classList.toggle("quiet", ph === 4 && i > 0);
        r.runs.forEach(function (two, v) { two.forEach(function (c, n) { c.classList.toggle("on", t > AT[v ? 3 : 0] + .35 + i * .34 + n * .14); }); });
      });
      put(note, SAY[ph][l]);
    }
    return { draw: draw, set: function (x) { t = x; draw(0); } };
  })();

  /* ── home-first: requests go home; when home stops answering they turn round and go to the cloud ── */
  var home = (function () {
    var svg = document.getElementById("v-home"), note = document.getElementById("v-home-note"), t = 0;
    var OFF = 5.2, END = 14, ME = [S ? 38 : 66, 115], HOME = [S ? 214 : 400, 55], CLOUD = [HOME[0], 175], TX = HOME[0] + (S ? 46 : 50);
    svg.setAttribute("viewBox", S ? "0 0 400 230" : "0 0 560 230");
    var SAY = [["It always tries home first. Click to switch the computer off", "Siempre prueba primero en casa. Pulsa para apagar el ordenador"], ["Home doesn’t answer: off to the cloud", "En casa no contestan: se va a la nube"], ["Still working, and nobody notices. Click to switch it back on", "Sigue funcionando y nadie lo nota. Pulsa para volver a encenderlo"]];
    var LAB = [["You", "Tú"], ["Computer at home", "Ordenador en casa"], ["No time limit", "Sin límite de tiempo"], ["Switched off", "Apagado"], ["Cloud", "Nube"], ["Just in case", "Por si acaso"], ["Doing the work", "Haciendo el trabajo"]];
    function way(b) { var m = (ME[0] + b[0]) / 2; return el(svg, "path", { d: "M" + ME + "C" + m + " " + ME[1] + " " + m + " " + b[1] + " " + b, class: "way" }); }
    var ways = [way(HOME), way(CLOUD)], len = ways.map(function (w) { return w.getTotalLength(); });
    var dots = [0, 1, 2, 3].map(function () { return el(svg, "circle", { r: 6, cx: -20, cy: -20 }); });
    function node(p, r) { var g = el(svg, "g", { transform: "translate(" + p + ")", class: "place" }); el(g, "circle", { r: r, class: "disc" }); return g; }
    var me = node(ME, 30); el(me, "circle", { cy: -8, r: 7.5, class: "skin" }); el(me, "path", { d: "M-15 17C-15 6.5 -8 3 0 3S15 6.5 15 17Z", class: "skin" });
    var h = node(HOME, 36); el(h, "path", { d: "M-20 -1L0 -19L20 -1M-15 -5V17H15V-5", class: "ln" }); el(h, "rect", { x: -7.5, y: 0, width: 15, height: 9.5, rx: 1.5, class: "screen" }); el(h, "path", { d: "M-10.5 12.500H10.5", class: "ln thin" });
    var c = node(CLOUD, 36); el(c, "path", { d: "M-12 11H12A8.5 8.5 0 0 0 13.5 -5.800A13 13 0 0 0 -11 -8A9.6 9.6 0 0 0 -12 11Z", class: "ln" });
    var cross = el(svg, "path", { d: "M" + (HOME[0] - 62) + " " + (HOME[1] - 8) + "l16 16m0 -16l-16 16", class: "cross" });
    function label(x, y, k) { return el(svg, "text", { x: x, y: y, class: k }); }
    var text = [label(ME[0], 166, "mid"), label(TX, 51, "big"), label(TX, 70, "sub"), label(TX, 171, "big"), label(TX, 190, "sub")];
    svg.addEventListener("click", function () { t = t < OFF ? (still ? 11 : OFF) : 0; draw(0); });
    // each trip: [starts, where, comes back empty-handed]
    var TRIPS = [[.2, 0], [1.4, 0], [2.6, 0], [3.8, 0], [5.6, 0, 1], [7.1, 1], [8.5, 1], [9.7, 1], [10.9, 1], [12.1, 1]], GO = .7;
    function draw(dt) {
      t = (t + dt) % END; var l = L(), off = t >= OFF, ph = !off ? 0 : t < 7.9 ? 1 : 2, used = 0, busy = [0, 0];
      dots.forEach(function (d) { d.style.opacity = 0; });
      TRIPS.forEach(function (a) {
        var x = (t - a[0]) / GO; if (x <= 0 || x >= 2 || used > 3 || (off && !a[2] && !a[1])) return;
        var w = a[1], at = x < 1 ? x : 2 - x; if (a[2]) at *= .84; else if (x > .8) busy[w] = 1;
        var q = ways[w].getPointAtLength(len[w] * at), d = dots[used++]; d.setAttribute("cx", q.x); d.setAttribute("cy", q.y); d.style.opacity = 1; d.setAttribute("class", x < 1 ? "ask" : a[2] ? "lost" : "answer");
      });
      h.classList.toggle("off", off); h.classList.toggle("on", !off); c.classList.toggle("on", t > 7.6);
      ways[0].classList.toggle("on", !off); ways[1].classList.toggle("on", t > 7.1);
      cross.classList.toggle("on", t > 6.25);
      put(text[0], LAB[0][l]); put(text[1], LAB[1][l]); put(text[2], LAB[off ? 3 : 2][l]); put(text[3], LAB[4][l]); put(text[4], LAB[t > 7.6 ? 6 : 5][l]);
      text[2].classList.toggle("red", off); put(note, SAY[ph][l]);
    }
    return { draw: draw, set: function (x) { t = x; draw(0); } };
  })();

  if (still) { slide.classList.add("live"); tests.set(10); home.set(11); new MutationObserver(function () { tests.draw(0); home.draw(0); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); return; }
  tests.draw(0); home.draw(0);
  var on = false, last = 0;
  function loop(now) { if (!on) return; var dt = Math.min(.05, (now - last) / 1000); last = now; tests.draw(dt); home.draw(dt); requestAnimationFrame(loop); }
  new IntersectionObserver(function (e) {
    var v = e[e.length - 1].isIntersecting; if (v) slide.classList.add("live");
    if (v && !on) { on = true; last = performance.now(); requestAnimationFrame(loop); } else if (!v) on = false;
  }, { threshold: .25 }).observe(slide);
})();
