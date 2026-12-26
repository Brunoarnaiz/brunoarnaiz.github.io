/* Bruno Arnaiz Santamaría — portfolio
   1) EN/ES: the English text lives in the HTML; Spanish lives here.
   2) Ink dots around the cursor (same as the StudyFlow cockpit).
   3) Reveal on scroll, footer year. */
(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");

  /* ── 1. language ─────────────────────────────────────────────── */
  var ES = {
    "skip": "Saltar al contenido",
    "nav.me": "What about me",
    "nav.building": "Construyendo",
    "nav.oss": "Código abierto",
    "nav.how": "Cómo construyo",
    "nav.contact": "Contacto",

    "hero.lede": "Desarrollador full-stack y de ingeniería de datos: construyo sistemas operativos de IA escalables y trazables.",
    "hero.cta1": "Ver proyectos",
    "hero.cta2": "Contáctame",
    "hero.m1k": "Desde",
    "hero.m1v": "Madrid, España",
    "hero.m2k": "Estudio",
    "hero.m2v": "Ciencia e Ingeniería de Datos · URJC",
    "hero.m3k": "Estado",
    "hero.m3v": "Buscando fundadores técnicos",


    "me.s1": "Soy Bruno, tengo 21 años y me cuesta dejar las cosas a medio entender. Si algo me llama la atención, <mark>tiro del hilo</mark> hasta saber cómo funciona, sea un plano de ingeniería, un problema de matemáticas o los altavoces de casa.",
    "me.s2": "Hace un par de años empecé a construir mis propios proyectos, casi siempre solo. He aprendido probando, equivocándome y volviendo a empezar, <mark>leyendo mucho</mark> y haciendo todas las preguntas que tenía, también las que suenan tontas.",
    "me.s3": "Lo que me hace sentir vivo es conocer a <mark>gente que vive lo que hace</mark> y que me lo explique como yo explico lo mío. Puedo pasarme horas en una conversación así, y siempre salgo con ganas de probar algo nuevo.",
    "me.s4": "Me gusta aprender cosas que pueda usar ese mismo día, echar una mano a los míos con lo que sé y <mark>apuntar un poco más alto</mark> de lo que parece razonable. Si tú también eres así, seguramente nos llevaremos bien.",
    "me.ask": "Preguntas que rondan mi cabeza últimamente",
    "me.k1": "Estudio",
    "me.p1": "Ciencia e Ingeniería de Datos en la Universidad Rey Juan Carlos.",
    "me.k2": "Experiencia",
    "me.p2": "Tres años en un puesto de administrativo en Viper Suministros Industriales.",
    "me.k3": "Construyendo",
    "me.p3": "Sistemas operativos agénticos escalables que ayudan a las empresas a ser más eficaces y a sacar su máximo potencial.",
    "me.k4": "Open source",
    "me.p4": "A menudo extraigo pequeñas partes de mis proyectos que me parecen interesantes y aplicables a muchos otros, y las publico en mi GitHub.",

    "de.k1": "Matemáticas y estadística",
    "de.p1": "Saber si un resultado es real o pura casualidad.",
    "de.k2": "Programación",
    "de.p2": "Estructuras de datos y algoritmos desde cero, en C++. Lo que más me gusta de la carrera.",
    "de.k3": "Ciencia de datos",
    "de.p3": "Explorar datos en R y construir modelos que predicen.",
    "de.k4": "Ingeniería de datos",
    "de.p4": "Diseñar bases de datos y mover datos de forma fiable. Lo que uso en todo lo que construyo.",
    "de.k5": "Los libros que más me han enseñado",
    "de.hint": "Pulsa un número y el árbol lo encuentra",
    "de.base": "Es la base de todo lo que construyo: un agente es tan bueno como <mark>los datos que tiene debajo.</mark>",
    "xp.s1": "Llevo tres años en un puesto de administrativo en Viper Suministros Industriales, y es un trabajo que agradezco mucho. Me ha ayudado a entender que el funcionamiento de una empresa va mucho más allá del producto que vende o el servicio que ofrece.",
    "xp.s2": "Lo más importante es cómo funciona la gente que trabaja dentro. Puedes tener el mejor producto del mundo, pero <mark>la cadena se rompe por el eslabón más débil.</mark>",
    "xp.d1": "Diciembre de 2023",
    "xp.k1": "Mi primer día en Viper",
    "xp.p1": "Empiezo en un puesto de administrativo y conozco una empresa por dentro.",
    "xp.d2": "Hace un año",
    "xp.k2": "Quiero algo mío",
    "xp.p2": "Aunque lo agradezco, me canso de trabajar para otro y empiezo a imaginar mis propios negocios.",
    "xp.d3": "Enero de 2026",
    "xp.k3": "Entro en la IA agéntica",
    "xp.p3": "Empiezo con Clawdbot, el proyecto que hoy se llama OpenClaw.",
    "xp.d4": "Verano de 2026",
    "xp.k4": "Trabajar sin parar",
    "xp.p4": "No paro en todo el verano y cierro encargos con un par de clientes, que hoy usan mi sistema operativo agéntico.",
    "xp.d5": "Hoy",
    "xp.k5": "LITS, mi propio proyecto",
    "xp.p5": 'Lo diseño desde el verano de 2026. <a href="#lits">Lo enseño más abajo ↓</a>',

    "bd.k": "LITS, un proyecto de un estudiante para estudiantes",
    "bd.p1": "Learning Infrastructure for Teachers and Students: un ecosistema que mantiene al día y en orden toda la información de tu curso, desde los primeros apuntes hasta el examen.",
    "bd.p2": "Debajo está mi tesis de construcción: <mark>bases de datos diseñadas para que agentes de IA lean y escriban en ellas.</mark> Primero ordeno la información y después llegan los agentes.",
    "bd.link": "Visitar LITS ↗",
    "bd.k1": "Leer",
    "bd.t1": "Cada tabla se diseña pensando en el agente que la va a usar, para que encuentre lo que necesita sin adivinar.",
    "bd.k2": "Escribir",
    "bd.t2": "Su trabajo vuelve a la base de datos, a su sitio. De ahí parte el siguiente agente.",
    "bd.k3": "Dejar rastro",
    "bd.t3": "Cada fila dice quién la escribió y cuándo. Por mucho que crezca, puedo seguir lo que ha pasado.",

    "oss.lead": "Me encanta la comunidad open source. Trato de colaborar en proyectos de otros y de compartir <mark>piezas de los míos</mark> que creo que son útiles y aplicables a muchos más. Vellum nació en <mark>mi primera hackathon</mark>, una de mis experiencias más enriquecedoras.",
    "oss.p1": "Tests de regresión para agentes de IA. Cambias un prompt y descubres qué has roto antes que tus usuarios.",
    "oss.p2": "Ejecuta tus agentes de IA en un ordenador de casa, sin límite de tiempo. Si se cae, sigue la nube.",
    "oss.p3": "Convierte planos en PDF en modelos 3D. Empezó en IndesIAhack, en Madrid, y luego seguí con él.",

    "how.p1": "Si has llegado hasta aquí, algo te ha llamado la atención. Esta es la idea de fondo: cómo funciona de verdad un sistema operativo agéntico diseñado desde el principio para <mark>integrar la IA de forma nativa.</mark>",
    "how.t1": "Empiezo por los datos. Escribo el esquema en SQL: las tablas, cómo se relacionan y qué puede tocar cada agente.",
    "how.t2": "Después programo los agentes en Python y TypeScript: el bucle, sus herramientas y qué hacen cuando algo falla.",
    "how.t3": "Escribo tests y registro cada ejecución. Si un agente se equivoca, busco el paso exacto, leo el código y lo arreglo.",
    "st.k1": "Lenguajes",
    "st.v1": "<li>Python <i>(agentes en local)</i></li><li>TypeScript / JavaScript <i>(Edge Functions y web)</i></li><li>C++</li><li>SQL · R</li>",
    "st.k2": "IA y agentes",
    "st.v2": "<li>Modelos cerrados vía Vercel AI Gateway</li><li>Modelos open source con Ollama <i>(Llama 3 8B, Qwen 8B)</i></li><li>Fine-tuning de modelos open source</li><li>Orquestación multiagente</li><li>Tool calling y MCP</li><li>Guardarraíles y trazabilidad de cada ejecución</li>",
    "st.k4": "Datos",
    "st.v4": "<li>PostgreSQL · Supabase</li><li>pandas · NumPy</li><li>R + Quarto</li><li>Modelos de regresión</li><li>Optimización de procesos</li>",
    "st.k5": "Infra y despliegue",
    "st.v5": "<li>Supabase Edge Functions</li><li>Vercel</li><li>Docker</li><li>Debian / Linux</li>",
    "st.k7": "Web",
    "st.v7": "<li>Next.js</li><li>React</li><li>HTML, CSS y JavaScript</li>",
    "f.t1": "una base de datos bien estructurada",
    "f.t2": "agentes que leen y escriben en ella",
    "f.t3": "reglas y trazabilidad",


    "about.p1": "Soy de Madrid y estudio Ciencia e Ingeniería de Datos en la Universidad Rey Juan Carlos. Soy ambicioso y tengo hambre de nuevas experiencias profesionales.",
    "about.p2": "Busco gente con ganas de <mark>construir y de vender</mark>: gente dispuesta a formar equipo y a ir en serio hasta cumplir los objetivos.",
    "about.p3": "Más allá de lo técnico, me considero honesto, leal con mis amigos y serio, aunque divertido cuando toca.",

    "contact.lede": "Si te ha interesado lo que hago y tienes un perfil técnico con algo que aportar, <mark>escríbeme.</mark> Leo todos los mensajes.",
    "contact.free": "También acepto proyectos freelance rápidos y concretos: pymes pequeñas o una idea bien definida.",
    "foot.built": "Hecho a mano con HTML, CSS y JavaScript."
  };

  var META = {
    en: { desc: "Data engineering and full-stack developer in Madrid. I build scalable and traceable AI operating systems, and LITS, a project by a student for students." },
    es: { desc: "Desarrollador full-stack y de ingeniería de datos en Madrid. Construyo sistemas operativos de IA escalables y trazables, y LITS, un proyecto de un estudiante para estudiantes." }
  };

  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var EN = {};
  nodes.forEach(function (el) {
    var key = el.getAttribute("data-i18n");
    if (!(key in EN)) EN[key] = el.innerHTML;
  });

  function store(lang) { try { localStorage.setItem("lang", lang); } catch (e) {} }
  function stored() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }

  function setLang(lang, save) {
    var dict = lang === "es" ? ES : EN;
    nodes.forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n")];
      if (v != null) el.innerHTML = v;
    });
    root.setAttribute("lang", lang);
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", META[lang].desc);
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    if (save) store(lang);
    fitHero();
  }

  /* hero: lede on one line on desktop (the name is drawn by name.js) */
  var hero = document.querySelector(".hero");
  var ledeEl = document.querySelector(".lede");
  function fit(el, maxPx) {
    var cs = getComputedStyle(hero);
    var avail = hero.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    el.style.fontSize = "100px";
    var w = el.getBoundingClientRect().width;
    if (!w) return;
    var size = Math.min(maxPx, (100 * avail) / w * 0.99);
    el.style.fontSize = size + "px";
    // text doesn't scale perfectly linearly (hinting, rounding): correct once
    var w2 = el.getBoundingClientRect().width;
    if (w2 > avail) el.style.fontSize = (size * avail / w2 * 0.995) + "px";
  }
  function fitHero() {
    if (!hero) return;
    if (ledeEl) {
      if (window.innerWidth >= 760) fit(ledeEl, 34);
      else ledeEl.style.fontSize = "";
    }
  }
  var fitQueued = false;
  window.addEventListener("resize", function () {
    if (!fitQueued) { fitQueued = true; requestAnimationFrame(function () { fitQueued = false; fitHero(); }); }
  });
  fitHero();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHero);

  var fromUrl = (location.search.match(/[?&]lang=(en|es)\b/) || [])[1];
  var initial = fromUrl || stored() || "en";
  if (initial !== "en") setLang(initial, false);

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); });
  });

  /* ── 2. ink dots around the cursor ───────────────────────────── */
  var x = -999, y = -999, queued = false;
  function paint() { queued = false; root.style.setProperty("--mx", x + "px"); root.style.setProperty("--my", y + "px"); }
  window.addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch") return;
    x = e.clientX; y = e.clientY;
    if (!queued) { queued = true; requestAnimationFrame(paint); }
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", function () { x = y = -999; paint(); });

  /* ── 3. reveal, year ─────────────────────────────────── */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
