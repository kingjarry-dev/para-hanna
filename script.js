// ===== EDITA AQUÍ =====
const C = {
  nombre: "Hanna",
  desde: "2026-07-01",
  elementos: [
    ["Ds", "Dr. Stone", "Ver a Senku y a los demás reconstruir la humanidad contigo, aunque el día pintara feo."],
    ["SnK", "Shingeki", "Tres murallas, titanes y un final que te hizo llorar y procesar durante semanas."],
    ["Mlp", "My Little Pony", "Una de las primeras series que vimos juntos. Me ayudó muchísimo, ¿sabes?"],
    ["Au", "Audios", "Tus audios todos chistosos diciéndome cualquier pendejada. Siempre tengo con quién hablar."],
    ["Ap", "Apoyo", "Fuiste un apoyo enorme para mí. Y yo soy tu mejor amigo: aquí estoy para ti."],
    ["Co", "Confianza", "Puedo contarte cualquier cosa, sin filtros ni máscaras."],
    ["Ri", "Risas", "Hasta tus ocurrencias más tontas me sacan una sonrisa."],
    ["Ha", "Hannita", "Banana gordis oficial. No existe otra persona igual que tú."]
  ],
  murallas: [
    ["MURALLA MARÍA", "Aunque todo este año haya sido un infierno, no tienes que atravesarlo sola."],
    ["MURALLA ROSE", "Aunque andes decaída, molesta o triste, aquí estoy para ti."],
    ["MURALLA SINA", "Aunque pase el tiempo, esta amistad no cambia. No te rindas, Hannita."]
  ],
  parrafos: [
    "Hanna, banana gordis, ¿cómo estás? Aquí tu mejor amigo, el pro hacker waza, hizo esto para ti con todo el cariño de su corazón.",
    "Sé que todo este año fue un infierno para ti. Sé que este regalo no es mucho, quizás no sea algo costoso, pero espero que te guste: lo hice con el cariño que te tengo.",
    "Hannitaaaa, no te rindas. Debes salir adelante con todos los obstáculos en tu camino.",
    "Te doy las gracias por haber sido un apoyo enorme para mí; te estoy agradecido de todo corazón. Igualmente yo puedo ser un apoyo para ti, soy tu mejor amigo después de todo.",
    "Todos esos momentos fueron hermosos con tu compañía. Tus audios todos chistosos diciéndome cualquier pendejada... y aunque no hacemos llamadas seguidas, al menos siempre tengo con quién hablar."
  ],
  firma: "Tu mejor amigo, el pro hacker waza ✦"
};
// ======================

(function () {
  var $ = function (s) { return document.querySelector(s); };
  var fx = $("#fx"), title = $("#title");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  title.textContent = "PARA " + C.nombre.toUpperCase();

  // ----- Música de fondo -----
  // El volumen inicial es 0.4 y el botón #mute empieza oculto (atributo hidden en index.html).
  var bgm = $("#bgm"), mute = $("#mute");
  bgm.volume = 0.4;
  function playBgm() {
    // play() devuelve una promesa: si falta el archivo o el navegador lo bloquea, se ignora sin romper la página
    try {
      var p = bgm.play();
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }
  mute.addEventListener("click", function () {
    if (bgm.paused) {
      // Música pausada -> reanudar
      playBgm();
      mute.classList.remove("off");
      mute.setAttribute("aria-label", "Pausar música");
      mute.title = "Pausar música";
    } else {
      // Música sonando -> pausar (se ve atenuado y tachado con .off)
      bgm.pause();
      mute.classList.add("off");
      mute.setAttribute("aria-label", "Reanudar música");
      mute.title = "Reanudar música";
    }
  });

  function chips() {
    var r = title.getBoundingClientRect();
    for (var i = 0; i < 28; i++) {
      var c = document.createElement("div");
      c.className = "chip";
      c.style.left = (r.left + rnd(0, r.width)) + "px";
      c.style.top = (r.top + rnd(0, r.height)) + "px";
      c.style.setProperty("--x", rnd(-60, 60) + "px");
      c.style.setProperty("--r", rnd(-300, 300) + "deg");
      c.style.animationDelay = rnd(0, .4) + "s";
      fx.appendChild(c);
      setTimeout(function (el) { el.remove(); }.bind(null, c), 2400);
    }
  }
  // Adorno: chispas de piedra que saltan desde una muralla al romperse
  function wallChips(x, y) {
    if (reduce) return;
    for (var i = 0; i < 18; i++) {
      var c = document.createElement("div");
      c.className = "chip";
      c.style.left = (x + rnd(-70, 70)) + "px";
      c.style.top = (y + rnd(-22, 22)) + "px";
      c.style.setProperty("--x", rnd(-90, 90) + "px");
      c.style.setProperty("--r", rnd(-300, 300) + "deg");
      fx.appendChild(c);
      setTimeout(function (el) { el.remove(); }.bind(null, c), 2400);
    }
  }
  function bubbles() {
    if (reduce) return;
    for (var i = 0; i < 16; i++) {
      var b = document.createElement("div");
      var s = rnd(8, 22);
      b.className = "bub";
      b.style.cssText = "left:" + rnd(0, 100) + "%;width:" + s + "px;height:" + s + "px;";
      b.style.setProperty("--d", rnd(8, 16) + "s");
      b.style.setProperty("--w", rnd(-40, 40) + "px");
      b.style.animationDelay = (-rnd(0, 12)) + "s";
      fx.appendChild(b);
    }
  }

  $("#revive").addEventListener("click", function () {
    this.disabled = true;
    this.style.display = "none";
    chips();
    title.className = "alive";
    $("#sub").textContent = "Revivió. Y sí, tomó bastante menos de 3,700 años.";
    var d = Math.floor((Date.now() - new Date(C.desde).getTime()) / 86400000);
    if (d > 0) $("#days").textContent = "Llevamos " + d.toLocaleString("es") + " días de amistad. Y subiendo.";
    bubbles();
    document.body.classList.add("on");
    // La música solo puede empezar tras un toque: aprovechamos este botón y mostramos el control
    playBgm();
    mute.hidden = false;
    setTimeout(function () { $("#s1").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }, 1400);
  });

  var grid = $("#grid");
  C.elementos.forEach(function (e, i) {
    var b = document.createElement("button");
    b.className = "cell";
    b.type = "button";
    b.innerHTML = '<div class="in"><div class="f"><span class="num">' + (i + 1) + '</span><span class="s">' + e[0] + '</span><span class="n">' + e[1] + '</span></div><div class="b">' + e[2] + '</div></div>';
    b.addEventListener("click", function () { b.classList.toggle("flip"); });
    grid.appendChild(b);
  });

  var broken = 0;
  C.murallas.forEach(function (m) {
    var box = document.createElement("div");
    box.className = "wallbox";
    box.innerHTML = '<p class="msg">' + m[1] + '</p><button class="wall" type="button"><span>' + m[0] + '</span><small>Toca para romperla</small><span class="hp"><i></i></span></button>';
    var w = box.querySelector(".wall"), hp = 6, bar = box.querySelector(".hp i");
    w.addEventListener("click", function () {
      hp--;
      bar.style.width = (hp / 6 * 100) + "%";
      w.classList.remove("hit");
      void w.offsetWidth;
      w.classList.add("hit");
      if (hp <= 0) {
        w.classList.add("broken");
        var r = w.getBoundingClientRect();
        wallChips(r.left + r.width / 2, r.top + r.height / 2);
        broken++;
        if (broken === C.murallas.length) $("#fin").classList.add("show");
      }
    });
    $("#walls").appendChild(box);
  });

  var v = 0, holding = false, finished = false, raf = 0;
  var val = $("#val"), fill = $("#fill"), bar = $("#bar"), done = $("#done"), hold = $("#hold");
  var MAX = 1e10;
  function burst() {
    var syms = ["Am", "♥", "Ri", "Le", "✦", "Ap", "Co"];
    for (var i = 0; i < 30; i++) {
      var s = document.createElement("div");
      s.className = "sym";
      s.textContent = syms[i % syms.length];
      s.style.left = "50%";
      s.style.top = "55%";
      s.style.fontSize = rnd(16, 34) + "px";
      s.style.setProperty("--x", rnd(-45, 45) + "vw");
      s.style.setProperty("--y", rnd(-45, 30) + "vh");
      s.style.setProperty("--r", rnd(-360, 360) + "deg");
      fx.appendChild(s);
      setTimeout(function (el) { el.remove(); }.bind(null, s), 2400);
    }
  }
  function tick() {
    if (holding && !finished) {
      v = v < 100 ? v + 0.9 : v * 1.04;
      if (v >= MAX) { v = MAX; finished = true; holding = false; done.textContent = "10 mil millones por ciento. Sí, es científico."; if (!reduce) burst(); }
    }
    val.textContent = (v < 1000 ? Math.floor(v) : Math.floor(v).toLocaleString("es")) + "%";
    fill.style.width = Math.min(v, 100) + "%";
    bar.classList.toggle("over", v > 100);
    if (holding || !finished) raf = requestAnimationFrame(tick);
  }
  function start(e) { e.preventDefault(); if (finished) return; holding = true; cancelAnimationFrame(raf); tick(); }
  function stop() { holding = false; }
  hold.addEventListener("pointerdown", start);
  window.addEventListener("pointerup", stop);
  hold.addEventListener("keydown", function (e) { if ((e.key === " " || e.key === "Enter") && !e.repeat) start(e); });
  hold.addEventListener("keyup", stop);
  hold.addEventListener("contextmenu", function (e) { e.preventDefault(); });

  // ----- El hechizo de la amistad: mini-juego de 8 chispas -----
  var magicStart = $("#magicStart"), stage = $("#stage"), magicScore = $("#magicScore");
  var sparkSymbols = ["✦", "♥", "★", "✿", "♪", "✧", "❀", "♡"];
  var TOTAL = 8, caught = 0;
  function newGame() {
    caught = 0;
    magicScore.textContent = "0 / " + TOTAL + " chispas";
    magicStart.textContent = "Reiniciar";
    stage.innerHTML = "";
    // 8 casillas (4 columnas x 2 filas), desordenadas y con algo de azar para que no se vean cuadriculadas
    var cells = [];
    for (var r = 0; r < 2; r++) for (var c = 0; c < 4; c++) cells.push([c, r]);
    cells.sort(function () { return Math.random() - 0.5; });
    cells.forEach(function (cell, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "spark";
      b.textContent = sparkSymbols[i % sparkSymbols.length];
      b.setAttribute("aria-label", "Chispa de la amistad " + (i + 1));
      b.style.left = ((cell[0] + 0.5) * 25 + rnd(-2.5, 2.5)) + "%";
      b.style.top = ((cell[1] + 0.5) * 50 + rnd(-6, 6)) + "%";
      b.style.animationDelay = (-rnd(0, 2)) + "s";
      b.addEventListener("click", function () {
        if (b.disabled) return;
        b.disabled = true;
        b.classList.add("pop");
        caught++;
        magicScore.textContent = caught + " / " + TOTAL + " chispas";
        setTimeout(function () { b.remove(); }, reduce ? 0 : 170);
        if (caught === TOTAL) {
          setTimeout(function () {
            stage.innerHTML = '<p class="magic-win">¡Frasco lleno de magia! ✨<small>Ocho chispas, ocho razones para quererte, Hannita.</small></p>';
            magicStart.textContent = "Jugar otra vez";
          }, reduce ? 0 : 220);
        }
      });
      stage.appendChild(b);
    });
  }
  magicStart.addEventListener("click", newGame);

  // ----- Galería: abrir la foto en grande y cerrarla al tocar -----
  var zoom = $("#zoom"), zoomImg = $("#zoomImg"), lastPhoto = null;
  function openPhoto(img) {
    lastPhoto = img;
    zoomImg.src = img.currentSrc || img.src;
    zoomImg.alt = img.alt;
    zoom.hidden = false;
    document.body.classList.add("lock");
    zoom.focus(); // para que Escape y los lectores de pantalla funcionen
  }
  function closePhoto() {
    if (zoom.hidden) return;
    zoom.hidden = true;
    document.body.classList.remove("lock");
    if (lastPhoto && document.body.contains(lastPhoto)) lastPhoto.focus();
  }
  Array.prototype.forEach.call(document.querySelectorAll(".gal img"), function (img) {
    // Si una foto no existe, se quita para no dejar un icono roto
    function dropBroken() { img.remove(); }
    if (img.complete && img.naturalWidth === 0) { dropBroken(); return; }
    img.addEventListener("error", dropBroken);
    img.addEventListener("click", function () { openPhoto(img); });
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openPhoto(img); }
    });
  });
  zoom.addEventListener("click", closePhoto);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePhoto(); });

  // ----- Adornos: las secciones aparecen suavemente al hacer scroll -----
  if (!reduce && "IntersectionObserver" in window) {
    var secs = document.querySelectorAll(".sec");
    Array.prototype.forEach.call(secs, function (s) { s.classList.add("reveal"); });
    var revealObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("vis"); obs.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    Array.prototype.forEach.call(secs, function (s) { revealObs.observe(s); });
  }

  var typed = false;
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  async function write() {
    var box = $("#text");
    for (var k = 0; k < C.parrafos.length; k++) {
      var p = document.createElement("p");
      box.appendChild(p);
      p.classList.add("cur");
      if (reduce) p.textContent = C.parrafos[k];
      else for (var ch of C.parrafos[k]) { p.textContent += ch; await wait(/[.,!?]/.test(ch) ? 200 : 28); }
      p.classList.remove("cur");
    }
    $("#sign").textContent = C.firma;
    $("#sign").classList.add("show");
  }
  new IntersectionObserver(function (en, o) {
    if (en[0].isIntersecting && !typed) { typed = true; o.disconnect(); write(); }
  }, { threshold: .5 }).observe($("#s4"));
})();
