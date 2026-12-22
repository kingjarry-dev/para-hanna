// ===== Misiones, insignias y sorpresa final (Etapa 6) =====
// Cada minijuego ganado emite "mision:ganada" (games.js) y aquí se convierte
// en una insignia guardada en este navegador (localStorage con try/catch).
// Al reunir todas las insignias se revela la sorpresa final; su sticker solo
// se pide en ese momento (loading="lazy"). Los textos, las insignias y la
// sorpresa se editan en C.misiones y C.sorpresa (script.js).
(function () {
  var $ = function (s, ctx) { return (ctx || document).querySelector(s); };
  var grid = $("#misionesGrid");
  var seccion = $("#misiones");
  if (!grid || !seccion) return;

  var M = (typeof C !== "undefined" && C && C.misiones) ? C.misiones : {};
  var S = (typeof C !== "undefined" && C && C.sorpresa) ? C.sorpresa : {};
  var T = M.textos || {};
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var CLAVE = (typeof M.claveStorage === "string" && M.claveStorage) ? M.claveStorage : "hanna_misiones_v1";

  var candado = $("#sorpresaCandado");
  var sorpresa = $("#sorpresa");
  var figura = $("#sorpresaFigura");
  var img = $("#sorpresaImg");
  var cuenta = $("#misionesCuenta");
  var barra = $("#misionesBar");
  var relleno = $("#misionesFill");
  var aviso = $("#misionesAviso");

  // ----- Textos editables desde C.misiones.textos y C.sorpresa -----
  function ponTexto(sel, valor) {
    var el = $(sel);
    if (el && typeof valor === "string" && valor !== "") el.textContent = valor;
  }
  ponTexto("#k-misiones", T.kicker);
  ponTexto("#t-misiones", T.titulo);
  ponTexto("#lead-misiones", T.lead);
  ponTexto("#misionesLabel", T.progreso);
  ponTexto("#sorpresaCandadoIcono", T.bloqueadaIcono);
  ponTexto("#sorpresaCandadoTitulo", T.bloqueadaTitulo);
  ponTexto("#sorpresaCandadoTexto", T.bloqueadaTexto);
  ponTexto("#sorpresaEyebrow", S.eyebrow);
  ponTexto("#sorpresaTitulo", S.titulo);
  ponTexto("#sorpresaMsg", S.mensaje);
  ponTexto("#sorpresaPie", S.pie);
  if (img && typeof S.stickerAlt === "string" && S.stickerAlt !== "") img.alt = S.stickerAlt;

  // ----- Insignias editables (se ignoran entradas repetidas o sin id) -----
  var insignias = [];
  var vistos = {};
  (Array.isArray(M.insignias) ? M.insignias : []).forEach(function (b) {
    if (!b || typeof b.id !== "string" || !b.id || vistos[b.id]) return;
    vistos[b.id] = true;
    insignias.push({
      id: b.id,
      icono: typeof b.icono === "string" && b.icono ? b.icono : "✦",
      nombre: typeof b.nombre === "string" && b.nombre ? b.nombre : b.id,
      serie: typeof b.serie === "string" ? b.serie : "",
      descripcion: typeof b.descripcion === "string" ? b.descripcion : "",
      enlace: typeof b.enlace === "string" ? b.enlace : "",
      enlaceTexto: typeof b.enlaceTexto === "string" && b.enlaceTexto ? b.enlaceTexto : "Ir al minijuego"
    });
  });
  var total = insignias.length;
  var porId = {};
  var tarjetas = {};
  var ganadas = {};
  var stickerListo = false;
  var sorpresaAbierta = false;

  // ----- Tarjetas de insignia -----
  function crearTarjeta(ins) {
    var li = document.createElement("li");
    li.className = "mision";
    li.setAttribute("data-mision", ins.id);

    var top = document.createElement("div");
    top.className = "mision-top";

    var icono = document.createElement("span");
    icono.className = "mision-icono";
    icono.setAttribute("aria-hidden", "true");
    icono.textContent = ins.icono;
    var check = document.createElement("span");
    check.className = "mision-check";
    check.setAttribute("aria-hidden", "true");
    check.textContent = "✓";
    icono.appendChild(check);

    var cab = document.createElement("div");
    cab.className = "mision-cab";
    if (ins.serie) {
      var serie = document.createElement("p");
      serie.className = "mision-serie";
      serie.textContent = ins.serie;
      cab.appendChild(serie);
    }
    var nombre = document.createElement("h3");
    nombre.className = "mision-nombre";
    nombre.textContent = ins.nombre;
    cab.appendChild(nombre);

    top.appendChild(icono);
    top.appendChild(cab);
    li.appendChild(top);

    if (ins.descripcion) {
      var desc = document.createElement("p");
      desc.className = "mision-desc";
      desc.textContent = ins.descripcion;
      li.appendChild(desc);
    }

    var pie = document.createElement("div");
    pie.className = "mision-pie";
    var estado = document.createElement("span");
    estado.className = "mision-estado";
    estado.textContent = (typeof T.pendiente === "string" && T.pendiente) ? T.pendiente : "Pendiente";
    pie.appendChild(estado);
    if (ins.enlace) {
      var a = document.createElement("a");
      a.className = "mision-link";
      a.href = ins.enlace;
      a.textContent = ins.enlaceTexto;
      pie.appendChild(a);
    }
    li.appendChild(pie);

    grid.appendChild(li);
    tarjetas[ins.id] = { li: li, estado: estado };
    porId[ins.id] = ins;
  }
  insignias.forEach(crearTarjeta);

  // ----- Almacenamiento seguro (si el navegador lo bloquea, la sesión sigue) -----
  function leerGuardadas() {
    try {
      var raw = window.localStorage.getItem(CLAVE);
      if (!raw) return [];
      var datos = JSON.parse(raw);
      if (!Array.isArray(datos)) return [];
      return datos.filter(function (id) { return typeof id === "string" && vistos[id]; });
    } catch (e) { return []; }
  }
  function guardar() {
    try { window.localStorage.setItem(CLAVE, JSON.stringify(Object.keys(ganadas))); } catch (e) {}
  }

  // ----- Pintar estado y progreso -----
  function cuantasGanadas() { return Object.keys(ganadas).length; }

  function marcarTarjeta(id, nueva) {
    var card = tarjetas[id];
    if (!card) return;
    card.li.classList.add("ganada");
    card.estado.textContent = (typeof T.ganada === "string" && T.ganada) ? T.ganada : "¡Conseguida!";
    if (nueva && !reduce) {
      card.li.classList.remove("nueva");
      void card.li.offsetWidth;
      card.li.classList.add("nueva");
      setTimeout(function () { card.li.classList.remove("nueva"); }, 1500);
    }
  }

  function actualizarProgreso() {
    var n = cuantasGanadas();
    if (cuenta) cuenta.textContent = n + " / " + total;
    if (barra) {
      barra.setAttribute("aria-valuemax", String(total));
      barra.setAttribute("aria-valuenow", String(n));
      barra.setAttribute("aria-valuetext", n + " de " + total + " insignias");
    }
    if (relleno) relleno.style.width = (total > 0 ? (n / total) * 100 : 0) + "%";
  }

  // ----- Sorpresa final: el sticker pesado solo se pide al desbloquear -----
  function mostrarSticker() {
    if (figura) { figura.classList.remove("sin-img"); figura.classList.add("cargada"); }
    if (img) img.hidden = false;
  }
  function respaldoSticker() {
    if (figura) { figura.classList.remove("cargada"); figura.classList.add("sin-img"); }
    if (img) img.hidden = true;
  }
  function cargarSticker() {
    if (stickerListo || !img) return;
    stickerListo = true;
    var src = (typeof S.sticker === "string") ? S.sticker.trim() : "";
    if (!src) { respaldoSticker(); return; }
    img.addEventListener("load", mostrarSticker);
    img.addEventListener("error", respaldoSticker);
    // Se muestra la figura (aún transparente) para que el navegador pueda
    // cargar el archivo perezoso; el respaldo ✦ queda detrás mientras tanto.
    img.hidden = false;
    img.src = src;
    if (img.complete && img.naturalWidth > 0) mostrarSticker();
  }
  function revelarSorpresa() {
    if (sorpresaAbierta) return;
    sorpresaAbierta = true;
    if (candado) candado.hidden = true;
    if (sorpresa) sorpresa.hidden = false;
    cargarSticker();
  }

  // ----- Recuperar insignias guardadas al abrir la página -----
  leerGuardadas().forEach(function (id) {
    if (!vistos[id] || ganadas[id]) return;
    ganadas[id] = true;
    marcarTarjeta(id, false);
  });
  actualizarProgreso();
  if (total > 0 && cuantasGanadas() >= total) revelarSorpresa();

  // ----- Nueva insignia al ganar un minijuego -----
  function alGanar(e) {
    var id = e && e.detail && e.detail.id;
    if (typeof id !== "string" || !vistos[id] || !tarjetas[id] || ganadas[id]) return;
    ganadas[id] = true;
    guardar();
    marcarTarjeta(id, true);
    actualizarProgreso();

    var ins = porId[id];
    var texto = ((typeof T.nueva === "string" && T.nueva) ? T.nueva : "¡Nueva insignia!") + " " + ins.nombre;
    var completa = total > 0 && cuantasGanadas() >= total;
    if (completa) {
      revelarSorpresa();
      texto += ". " + ((typeof T.desbloqueada === "string" && T.desbloqueada) ? T.desbloqueada : "¡Sorpresa desbloqueada!");
    }
    if (aviso) aviso.textContent = texto;
  }
  document.addEventListener("mision:ganada", alGanar);
})();
