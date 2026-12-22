// ===== "Nuestros recuerdos": galería + visor a pantalla completa =====
// La lista editable está en C.recuerdos (script.js). Este archivo solo la pinta
// y se encarga del visor (flechas, swipe, X/Esc y videos que nunca arrancan solos).
(function () {
  var $ = function (s, ctx) { return (ctx || document).querySelector(s); };
  var gal = $("#gal"); // galería
  var zoom = $("#zoom"), zoomImg = $("#zoomImg"), video = $("#viewerVideo");
  var cap = $("#viewerCap"), cuenta = $("#viewerCount"), msg = $("#viewerMsg");
  var btnCerrar = $("#viewerClose"), btnPrev = $("#viewerPrev"), btnNext = $("#viewerNext");
  var stage = $("#viewerStage");
  if (!gal || !zoom || !zoomImg || !video) return;

  // Textos de la sección (editables en C.recuerdosTexto)
  var T = C.recuerdosTexto || {};
  if (T.kicker) $("#k-fotos").textContent = T.kicker;
  if (T.titulo) $("#t-fotos").textContent = T.titulo;
  if (T.lead) $("#lead-fotos").textContent = T.lead;

  var items = [];       // solo recuerdos que existen / cargan bien
  var actual = -1;      // índice abierto en el visor
  var origen = null;    // botón que abrió el visor (para devolver el foco)

  // Quita un recuerdo roto (sin dejar hueco) y ajusta el visor si estaba abierto
  function quitar(item) {
    var i = items.indexOf(item);
    if (i === -1) return;
    items.splice(i, 1);
    if (item.boton && item.boton.parentNode) item.boton.parentNode.removeChild(item.boton);
    if (!zoom.hidden) {
      if (!items.length) { cerrar(); return; }
      if (actual >= items.length) actual = 0;
      if (i < actual) actual--;
      pinta();
    }
  }

  // Crea la miniatura (imagen o video sin controles) con carga diferida
  function crearItem(datos) {
    var tipo = datos.tipo === "video" ? "video" : "img";
    var pie = datos.pie || (tipo === "video" ? "Video de un recuerdo" : "Un recuerdo");
    var b = document.createElement("button");
    b.type = "button";
    b.className = "gal-item" + (tipo === "video" ? " gal-item--video" : "");
    b.setAttribute("aria-label", (tipo === "video" ? "Reproducir video: " : "Ampliar foto: ") + pie);
    var item = { tipo: tipo, archivo: datos.archivo, pie: pie, boton: b };
    var media;
    if (tipo === "video") {
      media = document.createElement("video");
      media.muted = true;
      media.playsInline = true;
      media.setAttribute("playsinline", "");
      media.setAttribute("muted", "");
      media.preload = "metadata";
      media.setAttribute("aria-hidden", "true");
      media.tabIndex = -1;
      var play = document.createElement("span");
      play.className = "gal-play";
      play.setAttribute("aria-hidden", "true");
      play.textContent = "▶";
      b.appendChild(media);
      b.appendChild(play);
    } else {
      media = document.createElement("img");
      media.alt = pie;
      media.loading = "lazy";
      media.decoding = "async";
      b.appendChild(media);
    }
    item.media = media;
    // Si falta el archivo, se quita el recuerdo sin icono roto
    media.addEventListener("error", function () { quitar(item); });
    b.addEventListener("click", function () {
      var idx = items.indexOf(item);
      if (idx !== -1) abrir(idx, b);
    });
    media.src = datos.archivo;
    if (tipo === "video") media.load(); // miniatura: solo metadatos, sin controles ni autoplay
    items.push(item);
    return b;
  }

  // Construye la galería desde C.recuerdos (lista editable)
  (C.recuerdos || []).forEach(function (d) {
    if (!d || !d.archivo) return;
    var b = crearItem(d);
    b.dataset.pie = d.pie || "";
    gal.appendChild(b);
  });
  // Si al construir ya hay imágenes rotas en caché, se eliminan
  items.slice().forEach(function (it) {
    if (it.tipo === "img" && it.media.complete && it.media.naturalWidth === 0) quitar(it);
  });
  // Si no queda ningún recuerdo, se oculta la galería sin dejar un hueco vacío
  if (!items.length) gal.hidden = true;

  // ---------- Visor a pantalla completa ----------
  function pinta() {
    var it = items[actual];
    if (!it) return;
    cuenta.textContent = (actual + 1) + " / " + items.length;
    cap.textContent = it.pie;
    if (msg) { msg.hidden = true; msg.textContent = ""; }
    if (it.tipo === "video") {
      zoomImg.hidden = true;
      zoomImg.removeAttribute("src");
      zoomImg.alt = "";
      video.hidden = false;
      video.controls = true;
      video.playsInline = true;
      video.setAttribute("preload", "metadata");
      if (video.getAttribute("data-src") !== it.archivo) {
        video.pause();
        video.setAttribute("data-src", it.archivo);
        video.src = it.archivo;
        video.load();
      } else {
        try { video.currentTime = 0; } catch (e) {}
      }
      // Nunca autoplay: siempre empieza en pausa y sin sonido hasta que ella toque play
      try { video.pause(); } catch (e) {}
      video.muted = false;
    } else {
      pararVideo();
      video.hidden = true;
      zoomImg.hidden = false;
      zoomImg.alt = it.pie;
      zoomImg.src = it.archivo;
    }
    zoom.setAttribute("aria-label", "Visor de recuerdos: " + it.pie);
  }
  function pararVideo() {
    if (!video) return;
    try { video.pause(); } catch (e) {}
    try { if (!video.hidden && video.currentTime > 0) video.currentTime = 0; } catch (e) {}
  }
  function abrir(idx, boton) {
    actual = idx;
    origen = boton || null;
    zoom.hidden = false;
    document.body.classList.add("lock");
    pinta();
    // Enfocamos el botón de cerrar para que Escape y lectores funcionen
    try { btnCerrar.focus({ preventScroll: true }); } catch (e) { btnCerrar.focus(); }
  }
  function cerrar() {
    if (zoom.hidden) return;
    pararVideo();
    zoom.hidden = true;
    document.body.classList.remove("lock");
    if (origen && document.body.contains(origen)) {
      try { origen.focus({ preventScroll: true }); } catch (e) { origen.focus(); }
    }
    origen = null;
  }
  function mover(paso) {
    if (zoom.hidden || items.length < 2) return;
    pararVideo();
    actual = (actual + paso + items.length) % items.length;
    pinta();
  }

  btnCerrar.addEventListener("click", cerrar);
  btnPrev.addEventListener("click", function () { mover(-1); });
  btnNext.addEventListener("click", function () { mover(1); });
  zoom.addEventListener("click", function (e) {
    // Clic en el fondo oscuro (fuera de controles, imagen o video) también cierra
    if (e.target === zoom) cerrar();
  });

  // Si una imagen o video del visor falla, avisa sin romper nada
  zoomImg.addEventListener("error", function () {
    if (zoom.hidden || zoomImg.hidden) return;
    zoomImg.hidden = true;
    if (msg) {
      msg.hidden = false;
      msg.textContent = "No se pudo cargar este recuerdo, pero puedes seguir viendo los demás.";
    }
  });
  video.addEventListener("error", function () {
    if (zoom.hidden || video.hidden) return;
    video.hidden = true;
    if (msg) {
      msg.hidden = false;
      msg.textContent = "No se pudo cargar este video, pero puedes seguir viendo los demás recuerdos.";
    }
  });

  // Teclado: Escape cierra, flechas cambian de recuerdo y Tab no se escapa del visor
  document.addEventListener("keydown", function (e) {
    if (zoom.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); cerrar(); return; }
    if (e.key === "ArrowRight") { e.preventDefault(); mover(1); return; }
    if (e.key === "ArrowLeft") { e.preventDefault(); mover(-1); return; }
    if (e.key === "Tab") {
      var focos = [btnCerrar, btnPrev, btnNext].concat(video.hidden ? [] : [video]);
      var i = focos.indexOf(document.activeElement);
      if (e.shiftKey) {
        e.preventDefault();
        focos[(i <= 0 ? focos.length : i) - 1].focus();
      } else {
        e.preventDefault();
        focos[(i + 1) % focos.length].focus();
      }
    }
  });

  // Swipe con el dedo (touch) y arrastre con mouse/lápiz (pointer)
  var inicio = null;
  function empezarSwipe(x, y) { inicio = { x: x, y: y }; }
  function terminarSwipe(x, y) {
    if (!inicio) return;
    var dx = x - inicio.x, dy = y - inicio.y;
    inicio = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) mover(dx < 0 ? 1 : -1);
  }
  stage.addEventListener("touchstart", function (e) {
    if (e.target === video || (e.target.closest && e.target.closest("video"))) { inicio = null; return; }
    if (e.touches.length === 1) empezarSwipe(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    if (inicio && e.changedTouches.length) terminarSwipe(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
  }, { passive: true });
  stage.addEventListener("touchcancel", function () { inicio = null; }, { passive: true });
  stage.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "touch") return; // el dedo lo maneja touchstart/touchend
    if (e.target === video || (e.target.closest && e.target.closest("video, button"))) return;
    empezarSwipe(e.clientX, e.clientY);
  });
  window.addEventListener("pointerup", function (e) {
    if (e.pointerType === "touch") return;
    terminarSwipe(e.clientX, e.clientY);
  });
  window.addEventListener("pointercancel", function (e) {
    if (e.pointerType !== "touch") inicio = null;
  });
  // Si la pestaña se oculta mientras suena un video del visor, se pausa
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) pararVideo();
  });
})();
