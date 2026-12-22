// ===== Minijuegos por serie (Etapa 5) =====
// Cinco minijuegos editables desde C.juegos (script.js): Revive a todos,
// Atrapa la magia, Maniobras y dos Memoramas kawaii. Sin librerías.
// Al ganar se emite "mision:ganada" en document con el id de la misión.
(function () {
  var $ = function (s, ctx) { return (ctx || document).querySelector(s); };
  var J = (typeof C !== "undefined" && C && C.juegos) ? C.juegos : {};
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function numCfg(v, def, min) {
    v = Number(v);
    if (!isFinite(v)) return def;
    return Math.max(min, v);
  }
  function ponTexto(el, txt) {
    if (el && typeof txt === "string" && txt !== "") el.textContent = txt;
  }
  function repite(s, n) {
    var out = "";
    for (var i = 0; i < n; i++) out += s;
    return out;
  }
  function enfocar(el) {
    if (!el || !el.focus) return;
    try { el.focus({ preventScroll: true }); } catch (err) { try { el.focus(); } catch (e2) {} }
  }
  function anunciar(id) {
    if (!id) return;
    try {
      document.dispatchEvent(new CustomEvent("mision:ganada", { detail: { id: id } }));
    } catch (err) {
      // Navegadores muy viejos: sin CustomEvent no hay insignia, pero el juego funciona.
      try {
        var ev = document.createEvent("CustomEvent");
        ev.initCustomEvent("mision:ganada", true, false, { id: id });
        document.dispatchEvent(ev);
      } catch (e2) {}
    }
  }

  // Aplica los textos editables de C.juegos al bloque HTML del juego
  function aplicarTextos(raiz, cfg, inicioFallback) {
    if (!raiz) return;
    if (typeof cfg.titulo === "string") ponTexto($(".juego-title", raiz), cfg.titulo);
    if (typeof cfg.hint === "string") ponTexto($(".juego-hint", raiz), cfg.hint);
    ponTexto($(".juego-start", raiz), cfg.empezar);
    ponTexto($(".juego-pausa-txt", raiz), cfg.pausa);
    ponTexto($(".juego-continuar", raiz), cfg.continuar);
    ponTexto($(".juego-again", raiz), cfg.otra);
    ponTexto($(".juego-msg", raiz), cfg.inicio || inicioFallback);
  }

  // Confeti pastel dentro del campo del juego (se salta con movimiento reducido)
  function crearConfeti(campo, cantidad) {
    if (reduce || !campo) return;
    var ancho = campo.clientWidth || 300;
    var alto = campo.clientHeight || 320;
    var colores = ["#ff9ec4", "#ffd166", "#9be7c4", "#9bd0ff", "#c7a4ff", "#fff0b3"];
    for (var i = 0; i < cantidad; i++) {
      var c = document.createElement("span");
      c.className = "juego-confeti";
      c.setAttribute("aria-hidden", "true");
      c.style.left = rnd(4, Math.max(8, ancho - 12)).toFixed(1) + "px";
      c.style.background = colores[i % colores.length];
      c.style.width = rnd(6, 10).toFixed(1) + "px";
      c.style.height = rnd(9, 15).toFixed(1) + "px";
      if (i % 3 === 0) c.style.borderRadius = "50%";
      c.style.setProperty("--cx", rnd(-55, 55).toFixed(0) + "px");
      c.style.setProperty("--cy", (alto + 40).toFixed(0) + "px");
      c.style.setProperty("--cr", rnd(-720, 720).toFixed(0) + "deg");
      c.style.animationDelay = rnd(0, 0.28).toFixed(2) + "s";
      campo.appendChild(c);
      (function (el) {
        setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2450);
      })(c);
    }
  }

  // Textito flotante (+1, ¡Pareja!, etc.) en coordenadas del stage
  function crearPop(stage, x, y, texto, color) {
    if (reduce || !stage) return;
    var p = document.createElement("span");
    p.className = "juego-pop";
    p.setAttribute("aria-hidden", "true");
    p.textContent = texto;
    p.style.left = Math.round(x) + "px";
    p.style.top = Math.round(y) + "px";
    if (color) p.style.color = color;
    stage.appendChild(p);
    setTimeout(function () { if (p.parentNode) p.parentNode.removeChild(p); }, 800);
  }

  // Estado compartido de cada juego: bucle rAF, pausa por pestaña oculta o
  // por salir de pantalla, botón Continuar y final con Jugar de nuevo.
  function crearControl(o) {
    var estado = "inactivo";
    var raf = 0, ultimo = 0, visible = true;
    var pausa = o.pausa, again = o.again, start = o.start;

    function pintarPausa() {
      if (pausa) pausa.hidden = estado !== "pausado";
    }
    function programa() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(ciclo);
    }
    function ciclo(ts) {
      raf = 0;
      if (estado !== "jugando") return;
      var dt = (ts - ultimo) / 1000;
      if (!(dt > 0)) dt = 0;
      if (dt > 0.1) dt = 0.1; // evita saltos enormes si el navegador congela frames
      ultimo = ts;
      o.tick(dt);
      if (estado === "jugando") programa();
    }
    function pausar() {
      if (estado !== "jugando") return;
      estado = "pausado";
      cancelAnimationFrame(raf); raf = 0;
      if (o.raiz) o.raiz.classList.remove("jugando");
      pintarPausa();
      if (o.alPausar) o.alPausar();
    }
    function reanudar() {
      if (estado !== "pausado" || document.hidden || !visible) return;
      estado = "jugando";
      if (o.raiz) o.raiz.classList.add("jugando");
      pintarPausa();
      ultimo = performance.now();
      if (o.alReanudar) o.alReanudar();
      enfocar(o.stage);
      programa();
    }
    function empezar() {
      cancelAnimationFrame(raf); raf = 0;
      estado = "jugando";
      if (o.raiz) o.raiz.classList.add("jugando");
      pintarPausa();
      if (again) again.hidden = true;
      if (start) start.hidden = true;
      if (o.msg) o.msg.classList.remove("gana", "pierde");
      if (o.alEmpezar) o.alEmpezar();
      if (estado !== "jugando") return;
      ultimo = performance.now();
      programa();
    }
    function terminar(gano) {
      if (estado === "terminado") return;
      estado = "terminado";
      cancelAnimationFrame(raf); raf = 0;
      if (o.raiz) o.raiz.classList.remove("jugando");
      pintarPausa();
      if (again) again.hidden = false;
      if (o.alTerminar) o.alTerminar(!!gano);
    }

    if (start) start.addEventListener("click", empezar);
    if (again) again.addEventListener("click", empezar);
    if (o.continuar) o.continuar.addEventListener("click", reanudar);
    document.addEventListener("visibilitychange", function () { if (document.hidden) pausar(); });
    if (o.stage) {
      o.stage.addEventListener("contextmenu", function (e) { e.preventDefault(); });
      if ("IntersectionObserver" in window) {
        try {
          var obs = new IntersectionObserver(function (entradas) {
            var en = entradas[entradas.length - 1];
            visible = !!(en && en.isIntersecting);
            if (!visible && o.stage) {
              // Evita pausas falsas por cambios de maquetación: solo pausa si de verdad salió de pantalla
              var r = o.stage.getBoundingClientRect();
              var vw = window.innerWidth || document.documentElement.clientWidth;
              var vh = window.innerHeight || document.documentElement.clientHeight;
              if (r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw) visible = true;
            }
            if (!visible) pausar();
          }, { threshold: 0.2 });
          obs.observe(o.stage);
        } catch (err) {}
      }
    }
    return { empezar: empezar, pausar: pausar, reanudar: reanudar, terminar: terminar, estado: function () { return estado; } };
  }

  // ===== 1. Revive a todos (Dr. Stone) =====
  (function () {
    var raiz = $("#juegoRevive");
    if (!raiz) return;
    var cfg = J.revive || {};
    aplicarTextos(raiz, cfg, "Pulsa «Empezar» y revive las estatuas antes de que se acabe el tiempo.");
    var stage = $("#reviveStage"), start = $("#reviveStart"), again = $("#reviveOtra");
    var msg = $("#reviveMsg"), pausa = $("#revivePausa"), continuar = $("#reviveContinuar");
    var tiempoEl = $("#reviveTiempo"), pctEl = $("#revivePct"), cuentaEl = $("#reviveCuenta"), comboEl = $("#reviveCombo");
    var campo = $(".juego-campo", raiz);

    var total = Math.max(1, Math.floor(numCfg(cfg.meta, 12, 1)));
    ponTexto(tiempoEl, String(Math.floor(numCfg(cfg.duracion, 40, 1))));
    ponTexto(cuentaEl, "0 / " + total);
    ponTexto(pctEl, "0 %");
    ponTexto(comboEl, "×1");

    var estatuas = [];
    var toquesMax = 3, ventanaS = 3, restante = 40, tiempo = 0;
    var revividas = 0, combo = 1, ultimoRevivido = -999;

    function actualizarHud() {
      ponTexto(tiempoEl, String(Math.max(0, Math.ceil(restante))));
      ponTexto(pctEl, Math.round((revividas / Math.max(1, total)) * 100) + " %");
      ponTexto(cuentaEl, revividas + " / " + total);
      ponTexto(comboEl, "×" + combo);
    }

    function construirEstatuas(n) {
      stage.innerHTML = "";
      estatuas = [];
      var sprites = Array.isArray(cfg.sprites) ? cfg.sprites : [];
      var nombres = Array.isArray(cfg.nombres) ? cfg.nombres : [];
      var listaNombres = nombres.length ? nombres : ["Estatua"];
      var listaSprites = sprites.length ? sprites : [""];
      for (var i = 0; i < n; i++) {
        var nombre = String(listaNombres[i % listaNombres.length] || ("Estatua " + (i + 1)));
        var sprite = listaSprites[i % listaSprites.length] || "";
        var b = document.createElement("button");
        b.type = "button";
        b.className = "revive-estatua";
        b.setAttribute("aria-label", "Estatua petrificada de " + nombre + ": tócala " + toquesMax + " veces para revivirla");
        var img = document.createElement("img");
        img.alt = "";
        img.draggable = false;
        img.decoding = "async";
        (function (btn, im) {
          im.addEventListener("error", function () { btn.classList.add("sin-img"); });
        })(b, img);
        if (sprite) img.src = sprite; else b.classList.add("sin-img");
        var emoji = document.createElement("span");
        emoji.className = "revive-emoji";
        emoji.setAttribute("aria-hidden", "true");
        emoji.textContent = "🗿";
        var nom = document.createElement("span");
        nom.className = "revive-nombre";
        nom.textContent = nombre;
        b.appendChild(img);
        b.appendChild(emoji);
        b.appendChild(nom);
        var est = { btn: b, nombre: nombre, toques: 0, revivida: false };
        (function (registro) {
          b.addEventListener("click", function () { golpear(registro); });
        })(est);
        estatuas.push(est);
        stage.appendChild(b);
      }
    }

    function golpear(est) {
      if (control.estado() !== "jugando" || !est || est.revivida) return;
      est.toques++;
      if (est.toques >= toquesMax) {
        est.toques = toquesMax;
        est.btn.classList.remove("golpe-1", "golpe-2");
        est.btn.classList.add("revivida");
        est.btn.disabled = true;
        est.btn.setAttribute("aria-label", est.nombre + ": revivida");
        est.revivida = true;
        if (ultimoRevivido >= 0 && tiempo - ultimoRevivido <= ventanaS) combo++;
        else combo = 1;
        ultimoRevivido = tiempo;
        revividas++;
        actualizarHud();
        var rs = stage.getBoundingClientRect(), rb = est.btn.getBoundingClientRect();
        crearPop(stage, rb.left - rs.left + rb.width / 2, rb.top - rs.top + rb.height / 3, "¡Revivida! ×" + combo);
        if (revividas >= total) control.terminar(true);
      } else {
        est.btn.classList.toggle("golpe-1", est.toques === 1);
        est.btn.classList.toggle("golpe-2", est.toques >= 2);
        est.btn.setAttribute("aria-label", "Estatua de " + est.nombre + ": " + (toquesMax - est.toques) + " toque(s) más para revivirla");
      }
    }

    var control = crearControl({
      raiz: raiz, stage: stage, start: start, again: again, msg: msg, pausa: pausa, continuar: continuar,
      alEmpezar: function () {
        cfg = J.revive || cfg;
        total = Math.max(1, Math.floor(numCfg(cfg.meta, 12, 1)));
        toquesMax = Math.max(1, Math.floor(numCfg(cfg.toques, 3, 1)));
        ventanaS = numCfg(cfg.ventanaCombo, 3000, 0) / 1000;
        restante = Math.max(1, numCfg(cfg.duracion, 40, 1));
        tiempo = 0;
        revividas = 0;
        combo = 1;
        ultimoRevivido = -999;
        construirEstatuas(total);
        actualizarHud();
        ponTexto(msg, cfg.hint);
        enfocar(estatuas[0] && estatuas[0].btn);
      },
      tick: function (dt) {
        restante -= dt;
        tiempo += dt;
        if (combo > 1 && tiempo - ultimoRevivido > ventanaS) {
          combo = 1;
          actualizarHud();
        } else {
          var t = String(Math.max(0, Math.ceil(restante)));
          if (tiempoEl.textContent !== t) tiempoEl.textContent = t;
        }
        if (restante <= 0) {
          restante = 0;
          actualizarHud();
          control.terminar(false);
        }
      },
      alTerminar: function (gano) {
        if (gano) {
          ponTexto(msg, cfg.gana || "¡Humanidad revivida!");
          msg.classList.add("gana");
          crearConfeti(campo, 26);
          anunciar("revive");
        } else {
          combo = 1;
          actualizarHud();
          ponTexto(msg, cfg.pierde || "Se acabó el tiempo. ¡Inténtalo de nuevo!");
          msg.classList.add("pierde");
        }
      }
    });
    construirEstatuas(total);
  })();

  // ===== 2. Atrapa la magia (My Little Pony) =====
  (function () {
    var raiz = $("#juegoMagia");
    if (!raiz) return;
    var cfg = J.magia || {};
    aplicarTextos(raiz, cfg, "Pulsa «Empezar» y atrapa la magia sin quedarte sin vidas.");
    var stage = $("#magiaStage"), start = $("#magiaStart"), again = $("#magiaOtra");
    var msg = $("#magiaMsg"), pausa = $("#magiaPausa"), continuar = $("#magiaContinuar");
    var tiempoEl = $("#magiaTiempo"), scoreEl = $("#magiaScore"), vidasEl = $("#magiaVidas"), comboEl = $("#magiaCombo");
    var campo = $(".juego-campo", raiz);

    var metaIni = Math.max(1, Math.floor(numCfg(cfg.meta, 15, 1)));
    var vidasIni = Math.max(1, Math.floor(numCfg(cfg.vidas, 3, 1)));
    ponTexto(tiempoEl, String(Math.floor(numCfg(cfg.duracion, 40, 1))));
    ponTexto(scoreEl, "0 / " + metaIni);
    ponTexto(vidasEl, repite("💖", vidasIni));
    ponTexto(comboEl, "×1");

    var meta = 15, duracion = 40, ventanaS = 2.5, vidasTotales = 3, vidas = 3;
    var restante = 40, tiempo = 0, magia = 0, combo = 1, ultimoBien = -999, spawnRestante = 0.25;
    var items = [], cesta = null, arcoiris = null, cestaX = 0, arrastrando = false;

    function actualizarHud() {
      ponTexto(tiempoEl, String(Math.max(0, Math.ceil(restante))));
      ponTexto(scoreEl, magia + " / " + meta);
      ponTexto(vidasEl, repite("💖", vidas) + repite("🖤", Math.max(0, vidasTotales - vidas)));
      ponTexto(comboEl, "×" + combo);
    }
    function pasoTeclado() {
      return Math.max(22, (stage.clientWidth || 300) * 0.085);
    }
    function colocarCesta(x) {
      if (!cesta) return;
      var ancho = stage.clientWidth || 320;
      var w = cesta.offsetWidth || 64;
      cestaX = Math.max(0, Math.min(Math.max(0, ancho - w), x));
      cesta.style.left = cestaX.toFixed(1) + "px";
    }
    function moverA(clientX) {
      if (!cesta) return;
      var r = stage.getBoundingClientRect();
      var w = cesta.offsetWidth || 64;
      colocarCesta(clientX - r.left - w / 2);
    }
    function quitarItem(i) {
      var it = items[i];
      if (!it) return;
      if (it.el && it.el.parentNode) it.el.parentNode.removeChild(it.el);
      items.splice(i, 1);
    }
    function limpiarItems() {
      for (var i = items.length - 1; i >= 0; i--) quitarItem(i);
      items = [];
    }

    function prepararEscena() {
      stage.innerHTML = "";
      items = [];
      arcoiris = document.createElement("div");
      arcoiris.className = "magia-arcoiris";
      arcoiris.setAttribute("aria-hidden", "true");
      stage.appendChild(arcoiris);

      cesta = document.createElement("div");
      cesta.className = "magia-cesta";
      cesta.setAttribute("aria-hidden", "true");
      var medallon = document.createElement("img");
      medallon.className = "magia-medallon";
      medallon.alt = "";
      medallon.draggable = false;
      medallon.decoding = "async";
      (function (c) {
        medallon.addEventListener("error", function () { c.classList.add("sin-img"); });
      })(cesta);
      var sprite = (typeof cfg.sprite === "string") ? cfg.sprite : "";
      if (sprite) medallon.src = sprite; else cesta.classList.add("sin-img");
      var estrella = document.createElement("span");
      estrella.className = "magia-estrella";
      estrella.setAttribute("aria-hidden", "true");
      estrella.textContent = "✦";
      cesta.appendChild(medallon);
      cesta.appendChild(estrella);
      stage.appendChild(cesta);
      if (sprite && medallon.complete && medallon.naturalWidth === 0) cesta.classList.add("sin-img");
      colocarCesta((stage.clientWidth - (cesta.offsetWidth || 64)) / 2);
    }

    var simbolos = { estrella: "★", corazon: "♥", cupcake: "🧁", destello: "✦", nube: "☁" };

    function crearItem() {
      var ancho = stage.clientWidth || 300;
      var r = Math.random();
      var tipo, bueno = true;
      if (r < 0.24) { tipo = "nube"; bueno = false; }
      else if (r < 0.46) tipo = "estrella";
      else if (r < 0.68) tipo = "corazon";
      else if (r < 0.86) tipo = "cupcake";
      else tipo = "destello";
      var el = document.createElement("span");
      el.className = "magia-item magia-item--" + tipo;
      el.setAttribute("aria-hidden", "true");
      el.textContent = simbolos[tipo];
      stage.appendChild(el);
      var w = el.offsetWidth || (tipo === "nube" ? 56 : 34);
      var h = el.offsetHeight || (tipo === "nube" ? 40 : 34);
      var x = 8 + Math.random() * Math.max(1, ancho - w - 16);
      var it = { el: el, tipo: tipo, bueno: bueno, x: x, y: -h - 8, w: w, h: h, vy: 110, resuelto: false };
      var progreso = duracion > 0 ? Math.min(1, tiempo / duracion) : 0;
      it.vy = 108 + progreso * 62 + Math.random() * 22;
      el.style.transform = "translate3d(" + it.x.toFixed(1) + "px," + it.y.toFixed(1) + "px,0)";
      items.push(it);
    }

    function recoger(it, x, y) {
      magia++;
      if (ultimoBien >= 0 && tiempo - ultimoBien <= ventanaS) combo++;
      else combo = 1;
      ultimoBien = tiempo;
      if (arcoiris) arcoiris.classList.toggle("visible", combo >= 3);
      actualizarHud();
      crearPop(stage, x, y, "+1 ×" + combo);
      if (magia >= meta) control.terminar(true);
    }

    function golpeNube(it, x, y) {
      vidas = Math.max(0, vidas - 1);
      combo = 1;
      ultimoBien = -999;
      if (arcoiris) arcoiris.classList.remove("visible");
      actualizarHud();
      crearPop(stage, x, y, "−1 vida", "var(--accent)");
      if (!reduce) {
        stage.classList.remove("golpe");
        void stage.offsetWidth;
        stage.classList.add("golpe");
        setTimeout(function () { stage.classList.remove("golpe"); }, 380);
      }
      if (vidas <= 0) control.terminar(false);
    }

    var control = crearControl({
      raiz: raiz, stage: stage, start: start, again: again, msg: msg, pausa: pausa, continuar: continuar,
      alEmpezar: function () {
        cfg = J.magia || cfg;
        meta = Math.max(1, Math.floor(numCfg(cfg.meta, 15, 1)));
        duracion = Math.max(1, numCfg(cfg.duracion, 40, 1));
        ventanaS = numCfg(cfg.ventanaCombo, 2500, 0) / 1000;
        vidasTotales = Math.max(1, Math.floor(numCfg(cfg.vidas, 3, 1)));
        vidas = vidasTotales;
        restante = duracion;
        tiempo = 0;
        magia = 0;
        combo = 1;
        ultimoBien = -999;
        spawnRestante = 0.25;
        arrastrando = false;
        prepararEscena();
        actualizarHud();
        ponTexto(msg, cfg.hint);
        enfocar(stage);
      },
      alPausar: function () { arrastrando = false; },
      tick: function (dt) {
        restante -= dt;
        tiempo += dt;
        if (combo > 1 && tiempo - ultimoBien > ventanaS) {
          combo = 1;
          if (arcoiris) arcoiris.classList.remove("visible");
          actualizarHud();
        } else {
          var t = String(Math.max(0, Math.ceil(restante)));
          if (tiempoEl.textContent !== t) tiempoEl.textContent = t;
        }
        if (restante <= 0) {
          restante = 0;
          actualizarHud();
          control.terminar(false);
          return;
        }
        var ancho = stage.clientWidth || 300;
        var alto = stage.clientHeight || 330;
        var cestaW = cesta.offsetWidth || 64;
        if (cestaX > ancho - cestaW) colocarCesta(ancho - cestaW);
        spawnRestante -= dt;
        if (spawnRestante <= 0 && items.length < 14) {
          crearItem();
          var progreso = duracion > 0 ? Math.min(1, tiempo / duracion) : 1;
          spawnRestante = 0.64 - progreso * 0.18 + Math.random() * 0.06;
        }
        var bx = cestaX + cestaW / 2;
        var by = cesta.offsetTop + 6;
        var alcance = cestaW / 2 + 14;
        for (var i = items.length - 1; i >= 0; i--) {
          var it = items[i];
          it.y += it.vy * dt;
          it.el.style.transform = "translate3d(" + it.x.toFixed(1) + "px," + it.y.toFixed(1) + "px,0)";
          var cx = it.x + it.w / 2, cy = it.y + it.h / 2;
          if (!it.resuelto && cy >= by) {
            it.resuelto = true;
            if (Math.abs(cx - bx) <= alcance) {
              if (it.bueno) {
                recoger(it, cx, by - 10);
                quitarItem(i);
                if (control.estado() !== "jugando") return;
                continue;
              } else {
                golpeNube(it, cx, by - 10);
                quitarItem(i);
                if (control.estado() !== "jugando") return;
                continue;
              }
            }
          }
          if (it.y > alto + 40) quitarItem(i);
        }
      },
      alTerminar: function (gano) {
        if (gano) {
          if (arcoiris) arcoiris.classList.add("visible");
          actualizarHud();
          ponTexto(msg, cfg.gana || "¡Magia a montones!");
          msg.classList.add("gana");
          crearConfeti(campo, 30);
          anunciar("magia");
        } else {
          combo = 1;
          if (arcoiris) arcoiris.classList.remove("visible");
          actualizarHud();
          ponTexto(msg, cfg.pierde || "La tormenta se llevó la magia por ahora...");
          msg.classList.add("pierde");
        }
      }
    });

    // Arrastrar con dedo/mouse y también mover con el mouse sin apretar
    stage.addEventListener("pointerdown", function (e) {
      if (control.estado() !== "jugando") return;
      e.preventDefault();
      enfocar(stage);
      arrastrando = true;
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
      moverA(e.clientX);
    });
    stage.addEventListener("pointermove", function (e) {
      if (control.estado() !== "jugando") return;
      if (arrastrando || e.pointerType === "mouse") {
        if (arrastrando) e.preventDefault();
        moverA(e.clientX);
      }
    });
    function soltar() { arrastrando = false; }
    stage.addEventListener("pointerup", soltar);
    stage.addEventListener("pointercancel", soltar);
    stage.addEventListener("lostpointercapture", soltar);
    stage.addEventListener("keydown", function (e) {
      if (control.estado() !== "jugando") return;
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        e.preventDefault();
        colocarCesta(cestaX - pasoTeclado());
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        e.preventDefault();
        colocarCesta(cestaX + pasoTeclado());
      } else if (e.key === " " || e.key === "Spacebar" || e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
      }
    });
    prepararEscena();
  })();

  // ===== 3. Maniobras (Shingeki no Kyojin) =====
  (function () {
    var raiz = $("#juegoManiobras");
    if (!raiz) return;
    var cfg = J.maniobras || {};
    aplicarTextos(raiz, cfg, "Pulsa «Empezar» y derriba a los gigantes antes de que se acabe el tiempo.");
    var stage = $("#maniobrasStage"), start = $("#maniobrasStart"), again = $("#maniobrasOtra");
    var msg = $("#maniobrasMsg"), pausa = $("#maniobrasPausa"), continuar = $("#maniobrasContinuar");
    var tiempoEl = $("#maniobrasTiempo"), cuentaEl = $("#maniobrasCuenta"), comboEl = $("#maniobrasCombo");
    var campo = $(".juego-campo", raiz);

    var metaIni = Math.max(1, Math.floor(numCfg(cfg.meta, 12, 1)));
    ponTexto(tiempoEl, String(Math.floor(numCfg(cfg.duracion, 30, 1))));
    ponTexto(cuentaEl, "0 / " + metaIni);
    ponTexto(comboEl, "×1");

    var duracion = 30, meta = 12, ventanaS = 2.6, restante = 30, tiempo = 0;
    var derribados = 0, combo = 1, ultimoGolpe = -999, tiroId = 0;
    var gigantes = [], heroe = null, linea = null, muroIzq = null, muroDer = null, heroX = 0, ancho = 320, alto = 330;

    function actualizarHud() {
      ponTexto(tiempoEl, String(Math.max(0, Math.ceil(restante))));
      ponTexto(cuentaEl, derribados + " / " + meta);
      ponTexto(comboEl, "×" + combo);
    }

    function limites() {
      ancho = stage.clientWidth || 320;
      alto = stage.clientHeight || 330;
      var pared = (muroIzq && muroIzq.offsetWidth) || 30;
      var minX = pared + 6;
      var maxX = Math.max(minX + 2, ancho - pared - 6 - 84);
      return { minX: minX, maxX: maxX };
    }

    function prepararEscena() {
      stage.innerHTML = "";
      gigantes = [];
      var lim = { minX: 30, maxX: 200 };
      muroIzq = document.createElement("div");
      muroIzq.className = "maniobra-muralla maniobra-muralla--izq";
      muroIzq.setAttribute("aria-hidden", "true");
      muroDer = document.createElement("div");
      muroDer.className = "maniobra-muralla maniobra-muralla--der";
      muroDer.setAttribute("aria-hidden", "true");
      stage.appendChild(muroIzq);
      stage.appendChild(muroDer);
      lim = limites();
      var num = Math.max(1, Math.min(4, Math.floor(numCfg(cfg.gigantes, 2, 1))));
      for (var i = 0; i < num; i++) {
        var el = document.createElement("div");
        el.className = "maniobra-gigante";
        el.setAttribute("aria-hidden", "true");
        el.innerHTML = '<i class="gigante-pierna gigante-pierna--izq"></i><i class="gigante-pierna gigante-pierna--der"></i><i class="gigante-brazo gigante-brazo--izq"></i><i class="gigante-torso"></i><i class="gigante-brazo gigante-brazo--der"></i><i class="gigante-cuello"></i><i class="gigante-cabeza"></i><span class="tit-punto"></span>';
        stage.appendChild(el);
        var fraccion = num === 1 ? 0.5 : i / (num - 1);
        var x = lim.minX + fraccion * (lim.maxX - lim.minX);
        var dir = i % 2 === 0 ? 1 : -1;
        var base = 38 + i * 10;
        el.style.left = x.toFixed(1) + "px";
        gigantes.push({ el: el, punto: $(".tit-punto", el), x: x, dir: dir, base: base, caido: false, reaparecer: 0 });
      }
      heroe = document.createElement("img");
      heroe.className = "maniobra-heroe";
      heroe.alt = "";
      heroe.draggable = false;
      heroe.decoding = "async";
      heroe.addEventListener("error", function () { heroe.classList.add("sin-img"); });
      var heroeSrc = (typeof cfg.heroe === "string") ? cfg.heroe : "";
      if (heroeSrc) heroe.src = heroeSrc; else heroe.classList.add("sin-img");
      stage.appendChild(heroe);
      var hw = heroe.offsetWidth || 64;
      heroX = Math.max(4, Math.min(ancho - hw - 4, (ancho - hw) / 2));
      heroe.style.left = heroX.toFixed(1) + "px";
      if (heroeSrc && heroe.complete && heroe.naturalWidth === 0) heroe.classList.add("sin-img");
      linea = document.createElement("div");
      linea.className = "maniobra-linea";
      linea.setAttribute("aria-hidden", "true");
      stage.appendChild(linea);
    }

    function elegirObjetivo() {
      var mejor = null, mejorDist = Infinity;
      var centroHeroe = heroX + (heroe && heroe.offsetWidth ? heroe.offsetWidth : 64) / 2;
      for (var i = 0; i < gigantes.length; i++) {
        var g = gigantes[i];
        if (g.caido) continue;
        var d = Math.abs(g.x + 42 - centroHeroe);
        if (d < mejorDist) { mejorDist = d; mejor = g; }
      }
      return mejor;
    }

    function dibujarLinea(px, py) {
      if (!linea || !heroe) return;
      var hw = heroe.offsetWidth || 64;
      var hh = heroe.offsetHeight || 70;
      var x1 = heroX + hw / 2;
      var y1 = alto - 4 - hh * 0.55;
      var dx = px - x1, dy = py - y1;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var ang = Math.atan2(dy, dx);
      linea.style.left = x1.toFixed(1) + "px";
      linea.style.top = y1.toFixed(1) + "px";
      linea.style.width = Math.max(0, dist).toFixed(1) + "px";
      linea.style.transform = "rotate(" + ang.toFixed(4) + "rad)";
      linea.classList.add("visible");
      var miTiro = ++tiroId;
      setTimeout(function () { if (miTiro === tiroId && linea) linea.classList.remove("visible"); }, reduce ? 80 : 240);
    }

    function fallar() {
      combo = 1;
      ultimoGolpe = -999;
      if (comboEl) comboEl.textContent = "×" + combo;
    }

    function acertar(g) {
      if (!g || g.caido || control.estado() !== "jugando") return;
      var rr = g.punto.getBoundingClientRect();
      derribados++;
      if (ultimoGolpe >= 0 && tiempo - ultimoGolpe <= ventanaS) combo++;
      else combo = 1;
      ultimoGolpe = tiempo;
      actualizarHud();
      var rs = stage.getBoundingClientRect();
      var px = rr.left - rs.left + rr.width / 2;
      var py = rr.top - rs.top + rr.height / 2;
      dibujarLinea(px, py);
      crearPop(stage, px, py, "¡Derribado! ×" + combo);
      g.caido = true;
      g.el.classList.add("derribado");
      g.reaparecer = reduce ? 0.15 : 0.42;
      if (derribados >= meta) control.terminar(true);
    }

    function intentarGolpe(clientX, clientY) {
      if (control.estado() !== "jugando") return false;
      var mejor = null, mejorDist = 30;
      for (var i = 0; i < gigantes.length; i++) {
        var g = gigantes[i];
        if (g.caido) continue;
        var r = g.punto.getBoundingClientRect();
        var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        var d = Math.sqrt((clientX - cx) * (clientX - cx) + (clientY - cy) * (clientY - cy));
        if (d <= mejorDist) { mejorDist = d; mejor = g; }
      }
      if (mejor) { acertar(mejor); return true; }
      return false;
    }

    var control = crearControl({
      raiz: raiz, stage: stage, start: start, again: again, msg: msg, pausa: pausa, continuar: continuar,
      alEmpezar: function () {
        cfg = J.maniobras || cfg;
        duracion = Math.max(1, numCfg(cfg.duracion, 30, 1));
        meta = Math.max(1, Math.floor(numCfg(cfg.meta, 12, 1)));
        ventanaS = numCfg(cfg.ventanaCombo, 2600, 0) / 1000;
        restante = duracion;
        tiempo = 0;
        derribados = 0;
        combo = 1;
        ultimoGolpe = -999;
        prepararEscena();
        actualizarHud();
        ponTexto(msg, cfg.hint);
        enfocar(stage);
      },
      tick: function (dt) {
        restante -= dt;
        tiempo += dt;
        if (combo > 1 && tiempo - ultimoGolpe > ventanaS) {
          combo = 1;
          actualizarHud();
        } else {
          var t = String(Math.max(0, Math.ceil(restante)));
          if (tiempoEl.textContent !== t) tiempoEl.textContent = t;
        }
        if (restante <= 0) {
          restante = 0;
          actualizarHud();
          control.terminar(false);
          return;
        }
        var lim = limites();
        var mejor = elegirObjetivo();
        if (mejor) {
          var hw = (heroe && heroe.offsetWidth) || 64;
          var objetivoX = Math.max(4, Math.min(ancho - hw - 4, mejor.x + 42 - hw / 2));
          heroX += (objetivoX - heroX) * Math.min(1, dt * 5);
          if (heroe) heroe.style.left = heroX.toFixed(1) + "px";
        }
        var progreso = duracion > 0 ? Math.min(1, tiempo / duracion) : 1;
        for (var i = 0; i < gigantes.length; i++) {
          var g = gigantes[i];
          if (g.caido) {
            g.reaparecer -= dt;
            if (g.reaparecer <= 0) {
              g.caido = false;
              g.el.classList.remove("derribado");
              g.x = Math.random() < 0.5 ? lim.minX : lim.maxX;
              g.dir = g.x <= lim.minX ? 1 : -1;
              g.el.style.left = g.x.toFixed(1) + "px";
            }
            continue;
          }
          var vel = (g.base + derribados * 3.2) * (1 + progreso * 0.45);
          if (vel > 170) vel = 170;
          g.x += g.dir * vel * dt;
          if (g.x <= lim.minX) { g.x = lim.minX; g.dir = 1; }
          else if (g.x >= lim.maxX) { g.x = lim.maxX; g.dir = -1; }
          g.el.style.left = g.x.toFixed(1) + "px";
        }
      },
      alTerminar: function (gano) {
        if (gano) {
          ponTexto(msg, cfg.gana || "¡Maniobras de escándalo!");
          msg.classList.add("gana");
          crearConfeti(campo, 26);
          anunciar("maniobras");
        } else {
          combo = 1;
          actualizarHud();
          ponTexto(msg, cfg.pierde || "Los gigantes aguantaron esta vez...");
          msg.classList.add("pierde");
        }
      }
    });

    stage.addEventListener("pointerdown", function (e) {
      if (control.estado() !== "jugando") return;
      e.preventDefault();
      enfocar(stage);
      if (!intentarGolpe(e.clientX, e.clientY)) fallar();
    });
    stage.addEventListener("keydown", function (e) {
      if (control.estado() !== "jugando") return;
      if (e.key === " " || e.key === "Spacebar" || e.key === "Enter") {
        e.preventDefault();
        if (e.repeat) return;
        var g = elegirObjetivo();
        if (g) acertar(g); else fallar();
      }
    });
    prepararEscena();
  })();

  // ===== 4 y 5. Memorama kawaii (Chiikawa y Sanrio) =====
  function formatoTiempo(seg) {
    seg = Math.max(0, Math.floor(seg || 0));
    var m = Math.floor(seg / 60), s = seg % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function crearMemorama(clave, ids) {
    var raiz = $(ids.raiz);
    if (!raiz) return;
    var cfg = J[clave] || {};
    aplicarTextos(raiz, cfg, "Pulsa «Empezar» y encuentra todas las parejas.");
    var stage = $(ids.stage), start = $(ids.start), again = $(ids.again);
    var msg = $(ids.msg), pausa = $(ids.pausa), continuar = $(ids.continuar);
    var tiempoEl = $(ids.tiempo), intentosEl = $(ids.intentos), parejasEl = $(ids.parejas), recordEl = $(ids.record);
    var campo = $(".juego-campo", raiz);
    stage.classList.add("memo-board");
    stage.style.gridTemplateColumns = "repeat(" + Math.max(2, Math.min(6, Math.floor(numCfg(cfg.columnas, 4, 2)))) + ", minmax(0, 1fr))";

    var claveRecord = cfg.claveRecord || ids.claveRecord;
    var total = 0, tiempoJuego = 0, intentos = 0, encontradas = 0;
    var cartas = [], primera = null, segunda = null, bloqueo = false, esperaFallo = 0;
    var mejor = leerRecord();

    function leerRecord() {
      try {
        var raw = window.localStorage.getItem(claveRecord);
        if (!raw) return null;
        var obj = JSON.parse(raw);
        if (obj && isFinite(obj.intentos) && isFinite(obj.tiempo) && Number(obj.intentos) >= 0 && Number(obj.tiempo) >= 0) {
          return { intentos: Number(obj.intentos), tiempo: Number(obj.tiempo) };
        }
      } catch (err) {}
      return null;
    }
    function textoRecord(rec) {
      return rec ? rec.intentos + " int. · " + formatoTiempo(rec.tiempo) : "—";
    }
    function guardarRecord() {
      var rec = { intentos: intentos, tiempo: Number(tiempoJuego.toFixed(1)) };
      var nuevo = !mejor || rec.intentos < mejor.intentos || (rec.intentos === mejor.intentos && rec.tiempo < mejor.tiempo);
      if (nuevo) {
        mejor = rec;
        try { window.localStorage.setItem(claveRecord, JSON.stringify(rec)); } catch (err) {}
      }
      ponTexto(recordEl, textoRecord(mejor));
      return nuevo;
    }
    function actualizarTimer() {
      var t = formatoTiempo(tiempoJuego);
      if (tiempoEl && tiempoEl.textContent !== t) tiempoEl.textContent = t;
    }

    function construirTablero() {
      stage.innerHTML = "";
      cartas = [];
      primera = null;
      segunda = null;
      bloqueo = false;
      esperaFallo = 0;
      var pares = Array.isArray(cfg.parejas) ? cfg.parejas : [];
      var validas = [];
      for (var p = 0; p < pares.length; p++) {
        var par = pares[p];
        if (!par) continue;
        validas.push({
          archivo: par.archivo ? String(par.archivo) : "",
          nombre: par.nombre ? String(par.nombre) : ("Pareja " + (validas.length + 1))
        });
      }
      total = validas.length;
      var mazo = [];
      for (var k = 0; k < validas.length; k++) {
        mazo.push({ pareja: k, archivo: validas[k].archivo, nombre: validas[k].nombre });
        mazo.push({ pareja: k, archivo: validas[k].archivo, nombre: validas[k].nombre });
      }
      for (var i = mazo.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = mazo[i]; mazo[i] = mazo[j]; mazo[j] = tmp;
      }
      function armarCarta(dato, indice) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "memo-carta";
        b.setAttribute("data-pareja", String(dato.pareja));
        b.setAttribute("data-indice", String(indice));
        b.setAttribute("aria-label", "Carta " + (indice + 1) + " boca abajo");
        var inner = document.createElement("span");
        inner.className = "memo-in";
        var dorso = document.createElement("span");
        dorso.className = "memo-cara memo-dorso";
        dorso.setAttribute("aria-hidden", "true");
        var frente = document.createElement("span");
        frente.className = "memo-cara memo-frente";
        var img = document.createElement("img");
        img.alt = "";
        img.loading = "lazy";
        img.decoding = "async";
        img.draggable = false;
        (function (fr, im) {
          im.addEventListener("error", function () { fr.classList.add("sin-img"); });
        })(frente, img);
        if (dato.archivo) img.src = dato.archivo; else frente.classList.add("sin-img");
        frente.appendChild(img);
        inner.appendChild(dorso);
        inner.appendChild(frente);
        b.appendChild(inner);
        var carta = { el: b, img: img, frente: frente, pareja: dato.pareja, nombre: dato.nombre, indice: indice, destapada: false, acertada: false };
        b.addEventListener("click", function () { voltear(carta); });
        return carta;
      }
      for (var c = 0; c < mazo.length; c++) {
        var carta = armarCarta(mazo[c], c);
        cartas.push(carta);
        stage.appendChild(carta.el);
      }
    }

    function ocultarFallo() {
      var a = primera, b = segunda;
      if (a) {
        a.destapada = false;
        a.el.classList.remove("destapada", "fallo");
        a.el.setAttribute("aria-label", "Carta " + (a.indice + 1) + " boca abajo");
      }
      if (b) {
        b.destapada = false;
        b.el.classList.remove("destapada", "fallo");
        b.el.setAttribute("aria-label", "Carta " + (b.indice + 1) + " boca abajo");
      }
      primera = null;
      segunda = null;
      bloqueo = false;
      esperaFallo = 0;
    }

    function voltear(carta) {
      if (control.estado() !== "jugando" || bloqueo || !carta || carta.acertada || carta.destapada) return;
      carta.destapada = true;
      carta.el.classList.add("destapada");
      carta.el.setAttribute("aria-label", "Carta " + (carta.indice + 1) + ": " + carta.nombre);
      if (!primera) { primera = carta; return; }
      segunda = carta;
      intentos++;
      ponTexto(intentosEl, String(intentos));
      if (primera.pareja === segunda.pareja) {
        var a = primera, b = segunda;
        primera = null;
        segunda = null;
        [a, b].forEach(function (c) {
          c.acertada = true;
          c.destapada = false;
          c.el.classList.remove("destapada");
          c.el.classList.add("acertada");
          c.el.setAttribute("aria-label", c.nombre + ": pareja encontrada");
          c.el.setAttribute("aria-disabled", "true");
          c.el.tabIndex = -1;
        });
        encontradas++;
        ponTexto(parejasEl, encontradas + " / " + total);
        var rs = stage.getBoundingClientRect(), rb = b.el.getBoundingClientRect();
        crearPop(stage, rb.left - rs.left + rb.width / 2, rb.top - rs.top + rb.height / 2, "¡Pareja!", "var(--glow)");
        if (encontradas >= total) control.terminar(true);
      } else {
        primera.el.classList.add("fallo");
        segunda.el.classList.add("fallo");
        bloqueo = true;
        esperaFallo = reduce ? 0.45 : 0.72;
      }
    }

    var control = crearControl({
      raiz: raiz, stage: stage, start: start, again: again, msg: msg, pausa: pausa, continuar: continuar,
      alEmpezar: function () {
        cfg = J[clave] || cfg;
        claveRecord = cfg.claveRecord || ids.claveRecord;
        tiempoJuego = 0;
        intentos = 0;
        encontradas = 0;
        construirTablero();
        actualizarTimer();
        ponTexto(intentosEl, "0");
        ponTexto(parejasEl, "0 / " + total);
        ponTexto(recordEl, textoRecord(mejor));
        ponTexto(msg, cfg.hint);
        if (!total) {
          ponTexto(msg, "Sin parejas configuradas para este memorama.");
          control.terminar(false);
          return;
        }
        enfocar(cartas[0] && cartas[0].el);
      },
      tick: function (dt) {
        tiempoJuego += dt;
        actualizarTimer();
        if (bloqueo) {
          esperaFallo -= dt;
          if (esperaFallo <= 0) ocultarFallo();
        }
      },
      alTerminar: function (gano) {
        if (gano) {
          var nuevo = guardarRecord();
          ponTexto(msg, (cfg.gana || "¡Memorama completado!") + (nuevo ? " ¡Nuevo récord!" : ""));
          msg.classList.add("gana");
          crearConfeti(campo, 36);
          anunciar(cfg.mision || "memorama");
        } else {
          ponTexto(msg, cfg.pierde || "Sin parejas para jugar esta vez.");
          msg.classList.add("pierde");
        }
      }
    });

    // Tablero visible desde el inicio, boca abajo y a la espera de «Empezar»
    construirTablero();
    ponTexto(parejasEl, "0 / " + total);
    ponTexto(recordEl, textoRecord(mejor));
  }

  crearMemorama("memoramaChiikawa", {
    raiz: "#juegoMemoChi", stage: "#memoChiBoard", start: "#memoChiStart", again: "#memoChiOtra",
    msg: "#memoChiMsg", pausa: "#memoChiPausa", continuar: "#memoChiContinuar",
    tiempo: "#memoChiTiempo", intentos: "#memoChiIntentos", parejas: "#memoChiParejas", record: "#memoChiRecord",
    claveRecord: "hanna_memorama_chiikawa_v1"
  });

  crearMemorama("memoramaSanrio", {
    raiz: "#juegoMemoSan", stage: "#memoSanBoard", start: "#memoSanStart", again: "#memoSanOtra",
    msg: "#memoSanMsg", pausa: "#memoSanPausa", continuar: "#memoSanContinuar",
    tiempo: "#memoSanTiempo", intentos: "#memoSanIntentos", parejas: "#memoSanParejas", record: "#memoSanRecord",
    claveRecord: "hanna_memorama_sanrio_v1"
  });
})();
