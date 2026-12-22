// ===== "Tus canciones favoritas": reproductor de la playlist de Hanna =====
// La lista, los títulos y las notas editables están en C.canciones (script.js).
// Los audios pesados NO se descargan hasta que ella toca play (preload="none").
(function () {
  var $ = function (s, ctx) { return (ctx || document).querySelector(s); };
  var $$ = function (s, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); };
  var audio = $("#playerAudio"), seek = $("#playerSeek"), vol = $("#playerVol");
  var playBtn = $("#playerPlay"), prevBtn = $("#playerPrev"), nextBtn = $("#playerNext");
  var tituloEl = $("#playerTitle"), notaEl = $("#playerNote"), curEl = $("#playerCur"), durEl = $("#playerDur");
  var msgEl = $("#playerMsg"), lista = $("#playlist"), eq = $("#playerEq"), volIcon = $("#volIcon");
  var seccion = $("#canciones");
  if (!audio || !seek || !lista || !seccion) return;

  var T = C.cancionesTexto || {};
  if (T.kicker) $("#k-canciones").textContent = T.kicker;
  if (T.titulo) $("#t-canciones").textContent = T.titulo;
  if (T.lead) $("#lead-canciones").textContent = T.lead;
  if (T.eyebrow) $(".player-eyebrow").textContent = T.eyebrow;
  if (T.vacio) tituloEl.textContent = T.vacio;

  // Limpia el nombre de archivo si algún día añades una canción sin título manual
  function tituloDesdeArchivo(src) {
    var base = decodeURIComponent(String(src || "").split("/").pop() || "");
    base = base.replace(/\.[a-z0-9]+$/i, "")
      .replace(/^YTSave\.to_YouTube_Media_/i, "")
      .replace(/_(?:\d{3})_vbr(?:\s*\(\d+\))?$/i, "")
      .replace(/^[A-Za-z0-9_-]{11}_/, "")
      .replace(/[_]+/g, " ")
      .replace(/[-]+/g, " ")
      .replace(/\s+/g, " ").trim();
    return base.charAt(0).toUpperCase() + base.slice(1) || "Canción sorpresa";
  }

  // Prepara la lista desde C.canciones (sin copias: cada fila es editable)
  var canciones = [];
  (C.canciones || []).forEach(function (c) {
    if (!c) return;
    var archivo = typeof c === "string" ? c : c.archivo;
    if (!archivo) return;
    var titulo = (typeof c === "object" && c.titulo) ? c.titulo : tituloDesdeArchivo(archivo);
    var nota = (typeof c === "object" && c.nota) ? c.nota : "";
    canciones.push({ archivo: archivo, titulo: titulo, nota: nota, failed: false });
  });
  if (!canciones.length) { seccion.classList.add("sin-canciones"); return; }

  var actual = 0;          // canción elegida
  var sonandoFav = false;  // hay una canción sonando ahora mismo
  var cargadaSrc = "";     // última canción puesta en <audio>
  var fallosSeguidos = 0;  // para saltar archivos que falten sin bucles
  var arrastrando = false; // mientras se mueve la barra de progreso
  var volumen = 0.8;
  var turno = 0;           // cambia con cada canción para ignorar avisos de una carga vieja

  // Fila de la playlist
  var filas = canciones.map(function (c, i) {
    var li = document.createElement("li");
    li.className = "song";
    var b = document.createElement("button");
    b.type = "button";
    b.className = "song-btn";
    b.innerHTML =
      '<span class="song-num" aria-hidden="true">' + String(i + 1).padStart(2, "0") + '</span>' +
      '<span class="eq song-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
      '<span class="song-main"><span class="song-title"></span><span class="song-note"></span></span>' +
      '<span class="song-dur" aria-hidden="true"></span>';
    $(".song-title", b).textContent = c.titulo;
    var nb = $(".song-note", b);
    if (c.nota) nb.textContent = c.nota; else nb.hidden = true;
    b.addEventListener("click", function () {
      if (i === actual && sonandoFav) pausar();
      else if (i === actual && !audio.paused) pausar();
      else reproducir(i);
    });
    li.appendChild(b);
    lista.appendChild(li);
    return { li: li, btn: b, dur: $(".song-dur", b) };
  });

  function fmt(seg) {
    if (!isFinite(seg) || seg < 0) seg = 0;
    var s = Math.floor(seg), m = Math.floor(s / 60);
    s = s % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  // ---------- Fondo musical: pausar mientras suena una favorita y reanudar al terminar ----------
  function suspenderFondo() {
    if (sonandoFav) return;
    sonandoFav = true;
    if (window.musicaFondo && window.musicaFondo.suspender) window.musicaFondo.suspender();
    pintaEstado();
  }
  function reanudarFondo() {
    if (!sonandoFav) return;
    sonandoFav = false;
    if (window.musicaFondo && window.musicaFondo.reanudar) window.musicaFondo.reanudar();
    pintaEstado();
  }

  // ---------- Pintar estado ----------
  function pintaProgreso() {
    var dur = audio.duration;
    var t = audio.currentTime || 0;
    curEl.textContent = fmt(t);
    durEl.textContent = fmt(isFinite(dur) ? dur : 0);
    if (!arrastrando) {
      if (isFinite(dur) && dur > 0) {
        seek.max = dur;
        seek.value = t;
        seek.style.setProperty("--p", ((t / dur) * 100).toFixed(1) + "%");
      } else {
        seek.max = 100;
        seek.value = 0;
        seek.style.setProperty("--p", "0%");
      }
      seek.setAttribute("aria-valuetext", fmt(t) + " de " + fmt(isFinite(dur) ? dur : 0));
    }
  }
  function pintaEstado() {
    var c = canciones[actual];
    var activo = sonandoFav;
    playBtn.textContent = activo ? "❚❚" : "▶";
    playBtn.classList.toggle("playing", activo);
    playBtn.setAttribute("aria-label", activo ? "Pausar " + c.titulo : "Reproducir " + c.titulo);
    playBtn.setAttribute("aria-pressed", activo ? "true" : "false");
    if (eq) eq.classList.toggle("playing", activo);
    tituloEl.textContent = c.titulo;
    if (c.nota) { notaEl.textContent = c.nota; notaEl.hidden = false; } else { notaEl.textContent = ""; notaEl.hidden = true; }
    filas.forEach(function (f, i) {
      var esActual = i === actual;
      f.btn.classList.toggle("current", esActual);
      f.btn.classList.toggle("playing", esActual && activo);
      f.li.classList.toggle("current", esActual);
      f.li.classList.toggle("playing", esActual && activo);
      f.btn.setAttribute("aria-current", esActual ? "true" : "false");
      if (esActual && isFinite(audio.duration)) f.dur.textContent = fmt(audio.duration);
      else if (esActual && c.failed) f.dur.textContent = "—";
      else if (!esActual) f.dur.textContent = "";
    });
  }
  function aviso(txt) { if (msgEl) msgEl.textContent = txt || ""; }
  function pintaVolumen() {
    audio.volume = volumen;
    if (vol) vol.value = volumen;
    if (volIcon) volIcon.textContent = volumen === 0 ? "🔇" : (volumen < 0.5 ? "🔉" : "🔊");
  }
  function pintaTiempo() {
    var c = canciones[actual];
    if (c && isFinite(audio.duration)) {
      var f = filas[actual];
      if (f) f.dur.textContent = fmt(audio.duration);
    }
    pintaProgreso();
  }

  // ---------- Elegir y reproducir ----------
  function cargar(i) {
    var c = canciones[i];
    if (!c) return;
    if (cargadaSrc !== c.archivo) {
      audio.pause();
      cargadaSrc = c.archivo;
      audio.src = c.archivo;
      audio.setAttribute("data-archivo", c.archivo);
      audio.load(); // preload sigue en "none": solo baja al pedir play/load
    }
  }
  function reproducir(i) {
    if (i < 0 || i >= canciones.length) return;
    if (canciones[i].failed) {
      // Si el archivo no existe, se salta al siguiente disponible
      var sig = i;
      for (var k = 0; k < canciones.length; k++) {
        sig = (sig + 1) % canciones.length;
        if (!canciones[sig].failed) break;
      }
      if (canciones[sig].failed) { aviso("No se pudo cargar ninguna canción. Revisa los archivos de C.canciones."); return; }
      i = sig;
    }
    actual = i;
    fallosSeguidos = 0;
    aviso("");
    cargar(actual);
    // Pausamos la música de fondo desde ya, mientras carga la canción
    suspenderFondo();
    if (audio.ended) { try { audio.currentTime = 0; } catch (e) {} }
    pintaEstado();
    pintaProgreso();
    var miTurno = ++turno;
    var p;
    try { p = audio.play(); } catch (e) { falloAudio(); return; }
    if (p && p.catch) {
      p.catch(function (err) {
        // Si ya se eligió otra canción, este aviso pertenece a la anterior: se ignora
        if (miTurno !== turno) return;
        if (err && err.name === "AbortError") return; // se pausó o cambió a mitad de carga
        if (err && err.name === "NotAllowedError") { // el navegador pidió un toque real
          reanudarFondo();
          return;
        }
        falloAudio();
      });
    }
  }
  function pausar() {
    turno++;
    audio.pause();
    reanudarFondo();
    pintaEstado();
    pintaProgreso();
  }
  function irA(i, seguirSonando) {
    var n = canciones.length;
    var idx = ((i % n) + n) % n;
    actual = idx;
    aviso("");
    if (seguirSonando) {
      reproducir(idx);
    } else {
      // En pausa: solo cambia la canción elegida sin empezar a sonar
      turno++;
      audio.pause();
      cargadaSrc = "";
      audio.removeAttribute("src");
      audio.setAttribute("data-archivo", "");
      audio.load();
      curEl.textContent = "0:00";
      durEl.textContent = "0:00";
      seek.value = 0; seek.max = 100; seek.style.setProperty("--p", "0%");
      filas.forEach(function (f) { f.dur.textContent = ""; });
      pintaEstado();
    }
  }
  // Si el MP3 falla (archivo ausente o corrupto), se marca y se intenta la siguiente
  function falloAudio() {
    var c = canciones[actual];
    if (!c || c.failed) return;
    c.failed = true;
    aviso("No se pudo cargar «" + c.titulo + "». Probemos con la siguiente.");
    reanudarFondo();
    pintaEstado();
    fallosSeguidos++;
    if (fallosSeguidos < canciones.length) {
      // Busca la siguiente canción que no haya fallado
      var next = actual;
      for (var k = 0; k < canciones.length; k++) {
        next = (next + 1) % canciones.length;
        if (!canciones[next].failed) { reproducir(next); return; }
      }
    }
    aviso("No se pudo cargar ninguna canción. Revisa los archivos de C.canciones.");
    reanudarFondo();
  }

  // ---------- Eventos del <audio> ----------
  audio.addEventListener("playing", function () {
    fallosSeguidos = 0;
    suspenderFondo();
    pintaEstado();
  });
  audio.addEventListener("timeupdate", pintaProgreso);
  audio.addEventListener("loadedmetadata", pintaTiempo);
  audio.addEventListener("durationchange", pintaTiempo);
  audio.addEventListener("ended", function () {
    // Pasa sola a la siguiente; al acabar la última, se detiene y se reanuda la música de fondo
    var next = -1;
    for (var j = actual + 1; j < canciones.length; j++) {
      if (!canciones[j].failed) { next = j; break; }
    }
    if (next === -1) {
      reanudarFondo();
      pintaEstado();
      pintaProgreso();
      aviso("Playlist terminada por ahora ✨ Pulsa play para repetir.");
      return;
    }
    aviso("");
    reproducir(next);
  });
  audio.addEventListener("error", function () {
    // Si acabamos de cambiar de src, los avisos viejos llegan con error = null: se ignoran
    if (!audio.getAttribute("src") || !audio.error) return;
    falloAudio();
  });

  // ---------- Controles ----------
  playBtn.addEventListener("click", function () {
    if (sonandoFav) pausar();
    else if (!audio.paused) pausar();
    else reproducir(actual);
  });
  prevBtn.addEventListener("click", function () {
    // Si vamos avanzados, anterior reinicia la canción; si no, va a la anterior
    if (!audio.paused) {
      if (actual > 0 && audio.currentTime > 3) { try { audio.currentTime = 0; } catch (e) {} return; }
      irA(actual - 1, true);
    } else {
      irA(actual - 1, false);
    }
  });
  nextBtn.addEventListener("click", function () { irA(actual + 1, sonandoFav); });
  seek.addEventListener("input", function () {
    arrastrando = true;
    var val = parseFloat(seek.value);
    var dur = audio.duration;
    if (isFinite(dur) && dur > 0 && cargadaSrc) {
      try { audio.currentTime = val; } catch (e) {}
      curEl.textContent = fmt(val);
      seek.style.setProperty("--p", ((val / dur) * 100).toFixed(1) + "%");
    }
  });
  function soltarSeek() { arrastrando = false; pintaProgreso(); }
  seek.addEventListener("change", soltarSeek);
  seek.addEventListener("pointerup", soltarSeek);
  seek.addEventListener("keyup", soltarSeek);
  if (vol) vol.addEventListener("input", function () {
    volumen = Math.min(1, Math.max(0, parseFloat(vol.value) || 0));
    pintaVolumen();
    if (sonandoFav) aviso("");
  });

  // Teclado: si el foco está en la barra de progreso, flechas ya funcionan nativo.
  // Barra espaciadora sobre el reproductor (sin estar en un botón) da play/pausa.
  seccion.addEventListener("keydown", function (e) {
    if (e.key === " " && !e.target.closest("button, input, a")) {
      e.preventDefault();
      if (sonandoFav) pausar(); else reproducir(actual);
    }
  });

  // Estado inicial
  pintaVolumen();
  pintaProgreso();
  pintaEstado();
})();
