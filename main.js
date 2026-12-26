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
    "nav.ventures": "Proyectos propios",
    "nav.oss": "Código abierto",
    "nav.how": "Cómo construyo",
    "nav.stack": "Stack",
    "nav.about": "Sobre mí",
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
    "xp.d3": "Febrero de 2026",
    "xp.k3": "Entro en la IA agéntica",
    "xp.p3": "Empiezo con una de las primeras versiones de OpenClaw, cuando acababa de dejar de llamarse Clawdbot.",
    "xp.d4": "Verano de 2026",
    "xp.k4": "Trabajar sin parar",
    "xp.p4": "No paro en todo el verano y cierro encargos con un par de clientes, que hoy usan mi sistema operativo agéntico.",
    "xp.d5": "Hoy",
    "xp.k5": "LITS, mi propio proyecto",
    "xp.p5": 'Llevo seis meses diseñándolo. <a href="#lits">Lo enseño más abajo ↓</a>',

    "proj.title": "Proyectos propios",
    "proj.intro": "Lo que llevo yo. Dos proyectos, una arquitectura. Los dos son privados; te los enseño en directo encantado.",
    "s.caption": "esquema ilustrativo",
    "s1.title": "Neuvora AOS: los departamentos del negocio alimentan una base de datos; los agentes leen y escriben en ella; encima, un panel de control con revisión humana.",
    "s1.d1": "captación",
    "s1.d2": "ventas",
    "s1.d3": "operaciones",
    "s1.d4": "atención",
    "s1.db": "base de datos",
    "s1.agents": "agentes",
    "s1.panel": "panel de control",
    "s1.human": "revisión humana",
    "p1.tag": "Sistemas operativos agénticos para negocios reales.",
    "p1.what": "Busco negocios y los analizo como una rueda, de principio a fin: desde la captación del cliente hasta la venta del producto. Automatizo todo lo posible hasta dejar solo unos pocos pasos de supervisión humana, y lo entrego como una aplicación.",
    "k.part": "Mi parte",
    "k.stack": "Stack",
    "k.result": "Resultado",
    "k.status": "Estado",
    "k.link": "Enlace",
    "p1.part": "Empiezo mapeando los departamentos del negocio y diseño la base de datos según dónde va a leer y escribir cada agente. Después construyo los agentes uno a uno, con especial cuidado en la trazabilidad de cada ejecución y en los guardarraíles de cada uno.",
    "p1.stack": "Supabase (Postgres + Edge Functions) · Vercel (deploy + AI Gateway) · Docker en Debian · Python · TypeScript",
    "p1.result": "En producción: plataforma privada de temario de oposiciones, hecha a medida para un cliente.",
    "p1.status": "Sistemas en producción y otros en desarrollo.",
    "p1.link": "Sistemas privados de clientes · demo en directo bajo petición →",
    "s2.title": "StudyFlow: el material del curso entra en una base de datos; LITS, el agente tutor, lo lee y responde por varios canales.",
    "s2.m1": "apuntes",
    "s2.m2": "guías docentes",
    "s2.m3": "ejercicios",
    "s2.tutor": "tutor",
    "s2.c3": "bloc",
    "p2.tag": "El aula virtual universitaria del futuro.",
    "p2.what": "Un aula virtual con la inteligencia artificial integrada de forma nativa. Llega lejos en muchos frentes: escritura a mano, redacción de apuntes, generación de ejercicios, seguimiento preciso del progreso y <strong>LITS</strong>, un agente que hace de profesor particular, accesible desde varios canales y con acceso inmediato a todo el material del curso: apuntes, guías docentes y ejercicios.",
    "p2.part": "Todo, de principio a fin.",
    "p2.stack": "El mismo stack que Neuvora · Supabase (Postgres + Edge Functions) · Vercel · Telegram",
    "p2.result": "Plan de negocio hecho. Objetivo: un piloto funcionando en una universidad en septiembre de 2027.",
    "p2.status": "En desarrollo, con usuarios de prueba reales (sin coste) que me ayudan a pulirlo.",
    "p2.link": "Todavía sin enlace público.",

    "oss.title": "Código abierto",
    "oss.intro": "Repos pequeños y públicos: clónalos, lee el código y ejecútalos.",
    "o1.cap": "Ejecución real con Claude: un cambio en el prompt para ahorrar costes hizo que el agente dejara de consultar los pedidos. Solo lo pilló el check de herramientas.",
    "o1.tag": "Tests de regresión para agentes de IA.",
    "o1.what": "Cambias un prompt, un modelo o una herramienta y descubres qué has roto antes que tus usuarios. Los casos de prueba van en un YAML; cada ejecución se compara con una referencia guardada, así ves qué ha empeorado y qué se ha arreglado, con un código de salida que entiende tu CI. Comprueba lo que el agente <em>hace</em> (las herramientas que llama), no solo lo que dice.",
    "o1.status": "Público · licencia MIT · tests en verde en <span class=\"nowrap\">Python 3.10–3.13</span>",

    "how.title": "Cómo construyo",
    "how.p1": "Si has llegado hasta aquí, algo te ha llamado la atención. Esta es la idea de fondo: cómo funciona de verdad un sistema operativo agéntico diseñado desde el principio para integrar la IA de forma nativa.",
    "how.p2": "Primero se ordena sobre el papel toda la información que se va a manejar, hasta el dato menos significativo. Por otro lado, se listan todos los procesos que hoy hacen personas o programas y que de verdad puede hacer la IA. Con eso ya se pueden construir las tablas de la base de datos y los agentes que leen y escriben en ellas. Así, por mucho que crezca la base de datos o pase el tiempo, los agentes dejan rastro de su trabajo y la IA puede entender hacia dónde va el negocio, sus puntos fuertes y sus puntos débiles.",
    "how.p3": "Por eso Neuvora y StudyFlow son lo mismo a nivel técnico: mismo stack, misma estructura, distinto cliente. Neuvora busca empresarios; StudyFlow, estudiantes.",
    "how.pieces": "agentes ⇄ base de datos ⇄ panel de control",
    "f.t1": "una base de datos bien estructurada",
    "f.t2": "agentes que leen y escriben en ella",
    "f.t3": "reglas y trazabilidad",
    "f.t4": "un empleado de IA real",
    "how.rulesk": "Tres reglas con las que construyo",
    "r1": "Primero se planifica; después se escribe el código.",
    "r2": "Ningún agente sube a producción sin comprobar que la trazabilidad de sus ejecuciones es precisa.",
    "r3": "Commit, commit, commit: no dejes para mañana lo que puedas commitear hoy.",

    "stack.title": "Stack",
    "stack.intro": "Lo que uso de verdad, no todo lo que he tocado.",
    "st.k1": "Lenguajes",
    "st.v1": "Python <i>(agentes en local)</i> · TypeScript / JavaScript <i>(Edge Functions y web)</i> · SQL · R",
    "st.k2": "IA y agentes",
    "st.v2": "Modelos cerrados vía Vercel AI Gateway · modelos open source con Ollama <i>(Llama 3 8B, Qwen 8B)</i> · fine-tuning de modelos open source · orquestación multiagente · tool calling y MCP · guardarraíles y trazabilidad de ejecuciones",
    "st.k3": "Cómo trabajo",
    "st.v3": "Claude Code <i>(mi herramienta del día a día)</i> · Codex · Kimi Code · Hermes · OpenClaw · agentes propios",
    "st.k4": "Datos",
    "st.v4": "PostgreSQL · Supabase · pandas · NumPy · R + Quarto · modelos de regresión · optimización de procesos",
    "st.k5": "Infra y despliegue",
    "st.v5": "Supabase Edge Functions · Vercel · Docker · Debian / Linux · systemd · Railway · Git y GitHub",
    "st.k6": "Automatización y canales",
    "st.v6": "n8n · bots de Telegram · scraping · voz con Twilio, Deepgram y ElevenLabs",
    "st.k7": "Web",
    "st.v7": "Next.js · React · HTML, CSS y JavaScript",

    "about.title": "Sobre mí",
    "about.p1": "Soy de Madrid y estudio Ciencia e Ingeniería de Datos en la Universidad Rey Juan Carlos. Soy ambicioso y tengo hambre de nuevas experiencias profesionales.",
    "about.p2": "Busco gente con ganas de construir <em>y</em> de vender: gente dispuesta a formar equipo y a ir en serio hasta cumplir los objetivos.",
    "about.p3": "Más allá de lo técnico, me considero honesto, leal con mis amigos y serio, aunque divertido cuando toca.",

    "contact.title": "Contacto",
    "contact.lede": "Si te ha interesado lo que hago y tienes un perfil técnico con algo que aportar, escríbeme. Leo todos los mensajes.",
    "contact.free": "También acepto proyectos freelance rápidos y concretos: pymes pequeñas o una idea bien definida.",
    "foot.built": "Hecho a mano con HTML, CSS y JavaScript."
  };

  var META = {
    en: { desc: "Advanced AI user building agentic operating systems already in use at small businesses. Data Science & Engineering student in Madrid." },
    es: { desc: "Usuario avanzado de IA construyendo sistemas operativos agénticos que ya usan pymes. Estudiante de Ciencia e Ingeniería de Datos en Madrid." }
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
