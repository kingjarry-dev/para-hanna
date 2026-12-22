// ===== EDITA AQUÍ =====
const C = {
  nombre: "Hanna",
  desde: "2026-07-01",
  cumple: { mes: 12, dia: 28 }, // cumpleaños de Hanna: mes (1-12) y día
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
  deseo: "Que nunca te falten motivos para sonreír, que la ciencia te acompañe y que sigamos siendo mejores amigos por muchos años más. ¡Te quiero, Hannita!",
  firma: "Tu mejor amigo, el pro hacker waza ✦",

  // ===== NUEVO: "Tus canciones favoritas" (playlist de amistad) =====
  // Títulos sacados del nombre de cada archivo. Edita título, archivo o nota;
  // si quieres añadir otra canción, copia una línea y cambia los datos.
  // Si dejas la nota vacía ("") no se muestra. Los duplicados de archivo no se repiten.
  canciones: [
    { titulo: "TV Girl – Blue Hair", archivo: "assets/YTSave.to_YouTube_Media_6qqzcqbDync_tv-girl-blue-hair-español_009_vbr.mp3", nota: "Para tararear sin que nadie juzgue." },
    { titulo: "Coldplay – Sparks", archivo: "assets/YTSave.to_YouTube_Media_8PTbogYpjhQ_Coldplay-Sparks-Sub-Español-Lyric-Video_009_vbr.mp3", nota: "Suave, suave, para bajar las revoluciones." },
    { titulo: "TV Girl – The Blonde", archivo: "assets/YTSave.to_YouTube_Media_SBWbv55oY1c_TV-Girl-The-Blonde-Sub-Español_011_vbr.mp3", nota: "Un clásico de la lista." },
    { titulo: "TV Girl – Louise", archivo: "assets/YTSave.to_YouTube_Media_SVkcvTB3qec_louise-tv-girl-sub-español_009_vbr.mp3", nota: "Para pensar en voz alta." },
    { titulo: "TV Girl – Loving Machine", archivo: "assets/YTSave.to_YouTube_Media_l900_KSYDQs_Tv-Girl-Loving-Machine-Sub-español_008_vbr.mp3", nota: "Ritmo para acompañar el trayecto." },
    { titulo: "Jasiel Núñez, Ed Maverick – Linda Mujer", archivo: "assets/YTSave.to_YouTube_Media_6reeW0s5Wzo_Jasiel-Nuñez-Ed-Maverick-Linda-Mujer-Letra_009_vbr.mp3", nota: "Modo nostalgia activado." },
    { titulo: "Los Del Limit – Amor Fugaz", archivo: "assets/YTSave.to_YouTube_Media_H7uUc-ivYuA_Los-Del-Limit-Amor-Fugaz-Letras-Lyrics_009_vbr.mp3", nota: "Para cantar fuerte (aunque sea en silencio)." },
    { titulo: "B-E-R – The Night Begins to Shine", archivo: "assets/YTSave.to_YouTube_Media_PYRZKKZuq7Q_B-E-R-The-Night-Begins-To-Shine-Lyrics-Sub-Español_009_vbr.mp3", nota: "Energía para cualquier día gris." },
    { titulo: "Mac DeMarco – My Kind of Woman", archivo: "assets/YTSave.to_YouTube_Media_VTSCfqHEVbQ_My-kind-of-woman-Mac-DeMarco-sub-español_009_vbr.mp3", nota: "Vibras tranquilas para bajar revoluciones." },
    { titulo: "Coldplay – Yellow", archivo: "assets/YTSave.to_YouTube_Media_Vte_kf5CSSM_Coldplay-Yellow-Sub-Español-Lyrics_009_vbr.mp3", nota: "Otra para cantar a todo pulmón." },
    { titulo: "Mi Banda El Mexicano – Feliz Feliz", archivo: "assets/YTSave.to_YouTube_Media_qgwF_3psxZY_Mi-Banda-El-Mexicano-Feliz-Feliz-Vídeo-con-Letra_009_vbr.mp3", nota: "Imposible quedarse quieto con esta." },
    { titulo: "zombiwebz – I'm So Blue for You", archivo: "assets/YTSave.to_YouTube_Media_yRqUtvEePdM_Im-so-blue-for-You-zombiwebz-letra-español-lyrics_009_vbr.mp3", nota: "Para los días azules (que igual se pasan bien)." }
  ],
  cancionesTexto: {
    kicker: "Capítulo 09 · Playlist",
    titulo: "Tus canciones favoritas, Hannita",
    lead: "Reuní aquí las canciones que te gustan para que suenen cuando tú quieras. Dale play, sube el volumen y cántalas sin pena: yo no me voy a quejar.",
    eyebrow: "Sonando ahora",
    vacio: "Elige una canción de la lista"
  },

  // ===== NUEVO: "Nuestros recuerdos" (galería + visor) =====
  // Edita, quita o añade recuerdos aquí. tipo: "img" o "video". Si un archivo
  // falta o no carga, la galería lo quita sola sin dejar icono roto ni huecos.
  recuerdos: [
    { tipo: "img", archivo: "assets/images.jpeg", pie: "Recuerdo 1 · Dr. Stone: Senku y Gen mirando las estrellas" },
    { tipo: "img", archivo: "assets/images (1).jpeg", pie: "Recuerdo 2 · Dr. Stone: el grupo reunido" },
    { tipo: "img", archivo: "assets/images (2).jpeg", pie: "Recuerdo 3 · My Little Pony: póster de la serie" },
    { tipo: "img", archivo: "assets/images (3).jpeg", pie: "Recuerdo 4 · My Little Pony: las ponis reunidas" },
    { tipo: "img", archivo: "assets/images (4).jpeg", pie: "Recuerdo 5 · Shingeki no Kyojin: Eren y Mikasa al atardecer" },
    { tipo: "img", archivo: "assets/images (5).jpeg", pie: "Recuerdo 6 · Shingeki no Kyojin: Eren, Armin y Mikasa" },
    { tipo: "img", archivo: "assets/images (6).jpeg", pie: "Recuerdo 7 · Shingeki no Kyojin: soldados en formación" },
    { tipo: "img", archivo: "assets/HEI7GFVY55CMLG4SANRP6WJIOE.jpg", pie: "Recuerdo 8 · Dr. Stone: ilustración principal de la serie" },
    { tipo: "img", archivo: "assets/filters_quality(95)format(webp).webp", pie: "Recuerdo 9 · Shingeki no Kyojin: rostro de Levi" },
    { tipo: "img", archivo: "assets/images (7).jpeg", pie: "Recuerdo 10 · Dr. Stone: Senku haciendo el signo de la paz" },
    { tipo: "img", archivo: "assets/images (8).jpeg", pie: "Recuerdo 11 · Chiikawa: Hachiware sonriendo" },
    { tipo: "img", archivo: "assets/images (9).jpeg", pie: "Recuerdo 12 · Chiikawa entre flores" },
    { tipo: "img", archivo: "assets/images (10).jpeg", pie: "Recuerdo 13 · Hello Kitty descansando" },
    { tipo: "img", archivo: "assets/images (11).jpeg", pie: "Recuerdo 14 · Shingeki no Kyojin: Mikasa en versión chibi" },
    { tipo: "img", archivo: "assets/957152103_4691905531070461_7656622454332823055_n.jpg", pie: "Recuerdo 15 · Sesión de juegos en la laptop" },
    { tipo: "img", archivo: "assets/957613709_1499988862112002_3523678032849102223_n.jpg", pie: "Recuerdo 16 · Lobby de juego en la pantalla" },
    { tipo: "img", archivo: "assets/957929591_1086125154490953_1634243719653444838_n.jpg", pie: "Recuerdo 17 · My Little Pony en la laptop" },
    { tipo: "img", archivo: "assets/958277249_3896554890484782_8224219801869632204_n.jpg", pie: "Recuerdo 18 · Captura de chat para el recuerdo" },
    { tipo: "img", archivo: "assets/958747680_2264748974443603_6378149712376844704_n.webp", pie: "Recuerdo 19 · Shingeki no Kyojin en la laptop" },
    { tipo: "video", archivo: "assets/AQOc7Cg88pw6RPCokuit4FRyIFB8iUIrFNG1nMus5aSU7culEpYwiD19SbW_fXu6ykHgF-bWBIJAXJAk6MnBh9XdnA49L6bOppILs_0sNw.mp4", pie: "Video · Un momento de juego en la laptop" }
  ],
  recuerdosTexto: {
    kicker: "Capítulo 11 · Recuerdos",
    titulo: "Nuestros recuerdos",
    lead: "Toca una foto o un video para verlo grande. Dentro puedes pasar con las flechas, deslizando el dedo o con ← →; se cierra con ✕ o Esc."
  },

  // ===== NUEVO: minijuegos por serie (Etapa 5) =====
  // Duración, meta, textos y listas de imágenes son editables. Cada juego usa
  // sus PNGs como sprites; si falta una imagen, se muestra un respaldo sin romperse.
  juegos: {
    revive: {
      duracion: 40, meta: 12, toques: 3, ventanaCombo: 3000,
      sprites: [
        "assets/384ece3cda8655987ef7a664910dc9dc.thumb.webp",
        "assets/d9N6Y7RcwfSZ4StGVIQXa_334UrZ1o2_fCDCVVTkFlM_500x.png.webp",
        "assets/mvqr51une3ld1.png",
        "assets/84bd2d7071d684ec3a588a0f84c87b3f.png"
      ],
      nombres: ["Senku", "Senku científico", "Ryusui", "Senku en piedra"],
      titulo: "Revive a todos",
      hint: "Toca cada estatua varias veces para romper la piedra y devolverle el color. Encadena revividas rápido para subir el combo.",
      inicio: "Pulsa «Empezar» y revive 12 estatuas antes de que se acabe el tiempo.",
      gana: "¡Humanidad revivida! Devolviste el color a todas las estatuas. La ciencia te aplaude.",
      pierde: "Se acabó el tiempo y la piedra ganó esta vez. ¡La ciencia pide otro intento!",
      pausa: "Juego en pausa", continuar: "Continuar", otra: "Jugar de nuevo", empezar: "Empezar"
    },
    maniobras: {
      duracion: 30, meta: 12, ventanaCombo: 2600, gigantes: 2,
      heroe: "assets/0f9132bd586edf7c95b7fc824829ca24.thumb.webp",
      titulo: "Maniobras",
      hint: "Toca el punto naranja de cada gigante para lanzar el garfio (o pulsa Espacio con el tablero enfocado). Los gigantes son siluetas genéricas hechas con CSS.",
      inicio: "Pulsa «Empezar» y derriba 12 gigantes en 30 segundos.",
      gana: "¡Maniobras de escándalo! 12 gigantes derribados y la humanidad a salvo.",
      pierde: "Los gigantes aguantaron esta vez... ¡Ajusta el equipo y vuelve a intentarlo!",
      pausa: "Juego en pausa", continuar: "Continuar", otra: "Jugar de nuevo", empezar: "Empezar"
    },
    magia: {
      duracion: 40, meta: 15, vidas: 3, ventanaCombo: 2500,
      sprite: "assets/images (22).jpeg",
      titulo: "Atrapa la magia",
      hint: "Arrastra el dedo o el mouse para mover la canasta (o usa ← →). Atrapa estrellas, corazones y cupcakes; esquiva las nubes de tormenta.",
      inicio: "Pulsa «Empezar» y atrapa 15 magias sin quedarte sin vidas.",
      gana: "¡Magia a montones! 15 destellos atrapados y una amistad que brilla en arcoíris.",
      pierde: "La tormenta se llevó la magia por ahora... ¡Respira y lanza otro hechizo!",
      pausa: "Juego en pausa", continuar: "Continuar", otra: "Jugar de nuevo", empezar: "Empezar"
    },
    memoramaChiikawa: {
      id: "memoChi", mision: "memorama", nombre: "Chiikawa", columnas: 4, claveRecord: "hanna_memorama_chiikawa_v1",
      parejas: [
        { archivo: "assets/images (8).jpeg", nombre: "Hachiware sonriendo" },
        { archivo: "assets/images (9).jpeg", nombre: "Chiikawa entre flores" },
        { archivo: "assets/32-1.png", nombre: "Chiikawa con destellos" },
        { archivo: "assets/Chiikawa.webp", nombre: "Chiikawa" },
        { archivo: "assets/tumblr_136e6a239bac2739768f0067f7c3df4b_5344d85d_1280.png", nombre: "Hachiware con vaso" },
        { archivo: "assets/images (1).png", nombre: "Trío Chiikawa" },
        { archivo: "assets/images (2).png", nombre: "Carita Chiikawa" },
        { archivo: "assets/ccfafa210fd70d0dc28f322c9d8f296c.png", nombre: "Chiikawa saltarín" }
      ],
      titulo: "Memorama kawaii · Chiikawa",
      hint: "Encuentra las 8 parejas. Cada pareja que intentas cuenta como intento; supera tu récord de intentos y tiempo.",
      inicio: "Pulsa «Empezar» y destapa las 8 parejas de Chiikawa y sus amigos.",
      gana: "¡Memorama completado! Encontraste todas las parejas de Chiikawa.",
      pausa: "Juego en pausa", continuar: "Continuar", otra: "Jugar de nuevo", empezar: "Empezar"
    },
    memoramaSanrio: {
      id: "memoSanrio", mision: "memorama", nombre: "Sanrio", columnas: 4, claveRecord: "hanna_memorama_sanrio_v1",
      parejas: [
        { archivo: "assets/520956c2ed92d7cb9424347009defb69.png", nombre: "Keroppi" },
        { archivo: "assets/f3095256f162a8a15b969b75d204c0cb.png", nombre: "My Melody" },
        { archivo: "assets/images (26).jpeg", nombre: "Kuromi" },
        { archivo: "assets/images (27).jpeg", nombre: "Grupo Sanrio" },
        { archivo: "assets/images (10).jpeg", nombre: "Hello Kitty descansando" },
        { archivo: "assets/images.png", nombre: "Paleta de Hello Kitty" }
      ],
      titulo: "Memorama kawaii · Sanrio",
      hint: "Encuentra las 6 parejas. Cada pareja que intentas cuenta como intento; supera tu récord de intentos y tiempo.",
      inicio: "Pulsa «Empezar» y destapa las 6 parejas de Hello Kitty y sus amigos.",
      gana: "¡Memorama completado! Encontraste todas las parejas de Sanrio.",
      pausa: "Juego en pausa", continuar: "Continuar", otra: "Jugar de nuevo", empezar: "Empezar"
    }
  },

  // ===== NUEVO: misiones, insignias y sorpresa final (Etapa 6) =====
  // Cada minijuego ganado desbloquea una insignia y se guarda en este navegador.
  // Al reunir las 4 insignias se revela la sorpresa final (texto + sticker).
  // Si falta el PNG del sticker se muestra una estrella como respaldo.
  misiones: {
    claveStorage: "hanna_misiones_v1",
    textos: {
      kicker: "Capítulo 10 · Misiones",
      titulo: "Misiones e insignias",
      lead: "Cada minijuego que ganas te da una insignia. Reúne las cuatro y desbloquea una sorpresa final hecha con mucho cariño.",
      progreso: "Insignias conseguidas",
      pendiente: "Pendiente",
      ganada: "¡Conseguida!",
      bloqueadaTitulo: "Sorpresa final bloqueada",
      bloqueadaTexto: "Completa las 4 misiones para descubrir lo que te espera.",
      bloqueadaIcono: "🔒",
      desbloqueada: "¡Sorpresa desbloqueada!",
      nueva: "¡Nueva insignia!"
    },
    insignias: [
      {
        id: "revive", icono: "🗿", nombre: "Ciencia en marcha", serie: "Dr. Stone",
        descripcion: "Revive a todos: devolviste el color a la humanidad con pura ciencia.",
        enlace: "#juegoRevive", enlaceTexto: "Ir a Revive a todos"
      },
      {
        id: "maniobras", icono: "⚔️", nombre: "Alas de la libertad", serie: "Shingeki no Kyojin",
        descripcion: "Maniobras: derribaste a los gigantes y protegiste las murallas.",
        enlace: "#juegoManiobras", enlaceTexto: "Ir a Maniobras"
      },
      {
        id: "magia", icono: "✨", nombre: "Hechizo de amistad", serie: "My Little Pony",
        descripcion: "Atrapa la magia: llenaste la canasta de destellos y corazones.",
        enlace: "#juegoMagia", enlaceTexto: "Ir a Atrapa la magia"
      },
      {
        id: "memorama", icono: "🃏", nombre: "Memoria kawaii", serie: "Chiikawa · Sanrio",
        descripcion: "Memorama: encontraste todas las parejas, ya sea con Chiikawa o con Sanrio.",
        enlace: "#juegoMemoChi", enlaceTexto: "Ir al Memorama"
      }
    ]
  },
  sorpresa: {
    eyebrow: "Sorpresa desbloqueada",
    titulo: "¡Ciencia y amistad para siempre!",
    mensaje: "Lo lograste, Hannita: completaste las cuatro misiones. Si Senku pudo revivir a la humanidad con ciencia, tú puedes con todo lo que venga. Gracias por ser mi mejor amiga; aquí estaré siempre para celebrar tus logros y acompañarte en los días grises.",
    sticker: "assets/deh7nvf-12d14acc-0c3e-47e4-b9b3-e7e06eaa292d.png",
    stickerAlt: "Senku y Ryusui celebrando juntos",
    pie: "Con todo mi cariño, tu mejor amigo el pro hacker waza ✦"
  }
};
// ======================

(function () {
  var $ = function (s, ctx) { return (ctx || document).querySelector(s); };
  var $$ = function (s, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); };
  var fx = $("#fx"), title = $("#title");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  title.textContent = "PARA " + C.nombre.toUpperCase();

  // ----- Adornos: si una imagen decorativa falta, se oculta sin dejar icono roto -----
  // (La galería tiene su propio manejo más abajo: ahí la foto que falta se elimina.)
  var SOFT_IMGS = "img.hero-deco, img.deco, img.shot, img.kitty-img";
  function hideSoftImage(img) {
    img.classList.add("broken");
    var collage = img.closest ? img.closest(".collage") : null;
    if (collage && !collage.querySelector("img:not(.broken)")) collage.classList.add("broken");
  }
  window.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && t.matches && t.matches(SOFT_IMGS)) hideSoftImage(t);
  }, true);
  $$(SOFT_IMGS).forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) hideSoftImage(img);
  });

  // ----- Partículas decorativas (capa #fx) -----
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
  // Chispas de piedra que saltan desde una muralla al romperse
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
  // Explosión pequeña de símbolos alrededor de un punto (coordenadas de pantalla)
  function miniBurst(x, y, symbols, count, dist) {
    if (reduce) return;
    dist = dist || 90;
    count = count || 14;
    symbols = symbols || ["✦", "♥", "✧"];
    for (var i = 0; i < count; i++) {
      var s = document.createElement("div");
      s.className = "sym";
      s.textContent = symbols[i % symbols.length];
      s.style.left = (x + rnd(-6, 6)) + "px";
      s.style.top = (y + rnd(-6, 6)) + "px";
      s.style.fontSize = rnd(13, 27) + "px";
      s.style.setProperty("--x", rnd(-dist, dist) + "px");
      s.style.setProperty("--y", rnd(-dist, dist * 0.7) + "px");
      s.style.setProperty("--r", rnd(-220, 220) + "deg");
      s.style.setProperty("--c", i % 2 ? "var(--accent)" : "var(--glow)");
      fx.appendChild(s);
      setTimeout(function (el) { el.remove(); }.bind(null, s), 2400);
    }
  }

  // ----- Música: tres pistas que cambian solas según la sección -----
  // Cada <audio> de index.html tiene su clave en data-track y cada sección indica
  // con data-track="drstone|shingeki|final" qué pista le toca.
  var TRACKS = {
    drstone: { audio: $("#bgm"), nombre: "Opening de Dr. Stone" },
    shingeki: { audio: $("#bgm-shingeki"), nombre: "Red Swan (Shingeki no Kyojin)" },
    final: { audio: $("#bgm-final"), nombre: "Akane (Boku no Kokoro)" }
  };
  var mute = $("#mute");
  var currentTrack = null, musicOn = false, started = false, favSonando = false;
  Object.keys(TRACKS).forEach(function (k) {
    TRACKS[k].audio.volume = 0.4;
    // Si el archivo de audio falla, se refleja como pausado sin romper la página
    TRACKS[k].audio.addEventListener("error", function () {
      if (currentTrack === k) failMusic();
    });
  });
  // La música de fondo solo suena si está activada y no hay una canción favorita sonando
  function fondoPuedeSonar() { return started && musicOn && !favSonando; }
  function pausarTrackActual() {
    if (currentTrack && TRACKS[currentTrack]) TRACKS[currentTrack].audio.pause();
  }
  function reflectMusic() {
    mute.hidden = !started;
    var activo = fondoPuedeSonar();
    mute.classList.toggle("off", started && !activo);
    mute.classList.toggle("playing", activo);
    var name = currentTrack ? TRACKS[currentTrack].nombre : "";
    var accion;
    if (favSonando) accion = musicOn ? "Música de fondo en pausa mientras suena tu canción" : "Activar música de fondo (sonará al terminar tu canción)";
    else accion = musicOn ? "Pausar música" : "Reanudar música";
    mute.setAttribute("aria-label", accion);
    mute.title = accion + (name ? " · " + name : "");
    $$("[data-track-btn]").forEach(function (b) {
      var on = b.getAttribute("data-track-btn") === currentTrack;
      b.classList.toggle("on", on);
      b.classList.toggle("playing", on && activo);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  function failMusic() { musicOn = false; reflectMusic(); }
  function playAudio(key) {
    if (!fondoPuedeSonar()) return;
    var t = TRACKS[key];
    if (!t) return;
    try {
      // play() devuelve una promesa: si falta el archivo o el navegador lo bloquea, se ignora
      var p = t.audio.play();
      if (p && p.catch) p.catch(function (err) {
        // AbortError es normal si pausamos o cambiamos de pista antes de que arranque
        if (err && (err.name === "AbortError" || /aborted|interrupted/i.test(err.message || ""))) return;
        if (currentTrack === key) failMusic();
      });
    } catch (e) { failMusic(); }
  }
  // Cambia de pista. Si ya es la misma, NO reinicia: solo reanuda si estaba pausada.
  function setTrack(key, forcePlay) {
    if (!TRACKS[key]) return;
    if (currentTrack === key) {
      if (forcePlay) musicOn = true;
      reflectMusic();
      if (fondoPuedeSonar() && TRACKS[key].audio.paused) playAudio(key);
      return;
    }
    pausarTrackActual();
    currentTrack = key;
    if (forcePlay) musicOn = true;
    reflectMusic();
    if (fondoPuedeSonar()) playAudio(key);
  }
  // Botón flotante ♪: pausa o reanuda SOLO la música de fondo
  mute.addEventListener("click", function () {
    if (!started) return;
    if (musicOn) {
      musicOn = false;
      pausarTrackActual();
    } else {
      musicOn = true;
      if (!currentTrack) currentTrack = "drstone";
    }
    reflectMusic();
    if (fondoPuedeSonar() && currentTrack && TRACKS[currentTrack].audio.paused) playAudio(currentTrack);
  });
  // Puente para music.js: las canciones favoritas pausan el fondo y lo reanudan al terminar
  window.musicaFondo = {
    suspender: function () {
      if (favSonando) return;
      favSonando = true;
      pausarTrackActual();
      reflectMusic();
    },
    reanudar: function () {
      if (!favSonando) return;
      favSonando = false;
      reflectMusic();
      if (!currentTrack) currentTrack = "drstone";
      if (fondoPuedeSonar() && TRACKS[currentTrack].audio.paused) playAudio(currentTrack);
    },
    enPausaPorCancion: function () { return favSonando; }
  };
  // Chips de música de cada sección: eligen (o reanudan) esa pista
  $$("[data-track-btn]").forEach(function (b) {
    b.addEventListener("click", function () {
      started = true;
      setTrack(b.getAttribute("data-track-btn"), true);
    });
  });

  // ----- Cumpleaños (28 de diciembre; se calcula solo según la fecha del dispositivo) -----
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  function estadoCumple(hoy) {
    hoy = hoy || new Date();
    var y = hoy.getFullYear(), MS = 86400000;
    var hoyMid = new Date(y, hoy.getMonth(), hoy.getDate());
    var anterior = new Date(y - 1, C.cumple.mes - 1, C.cumple.dia);
    var desdeAnterior = Math.round((hoyMid - anterior) / MS);
    // Todavía dentro de la semana de fiesta (aunque haya cruzado el año)
    if (desdeAnterior >= 0 && desdeAnterior <= 7) return { tipo: desdeAnterior === 0 ? "hoy" : "pasado", dias: desdeAnterior };
    var este = new Date(y, C.cumple.mes - 1, C.cumple.dia);
    var diff = Math.round((este - hoyMid) / MS);
    if (diff === 0) return { tipo: "hoy", dias: 0 };
    if (diff > 0) return { tipo: "antes", dias: diff };
    if (-diff <= 7) return { tipo: "pasado", dias: -diff };
    var sig = new Date(y + 1, C.cumple.mes - 1, C.cumple.dia);
    return { tipo: "antes", dias: Math.round((sig - hoyMid) / MS) };
  }
  var badge = $("#cumpleBadge"), cumpleTitle = $("#cumpleTitle"), cumpleLead = $("#cumpleLead");
  function pintarCumple() {
    var e = estadoCumple();
    var fechaTxt = C.cumple.dia + " de " + MESES[C.cumple.mes - 1];
    var esHoy = e.tipo === "hoy";
    var n = e.dias;
    document.body.classList.toggle("es-cumple", esHoy);
    if (esHoy) {
      badge.textContent = "🎂 ¡Hoy es el cumpleaños de " + C.nombre + "! · " + fechaTxt;
      cumpleTitle.textContent = "¡Feliz cumpleaños, " + C.nombre + "! 🎂";
      cumpleLead.textContent = "Hoy es " + fechaTxt + ", tu día. Sopla las velas, pide un deseo y recibe todo el cariño del mundo (o por lo menos el de tu mejor amigo).";
    } else if (e.tipo === "pasado") {
      badge.textContent = "🎂 El cumple de " + C.nombre + " fue hace " + n + (n === 1 ? " día" : " días") + " · " + fechaTxt;
      cumpleTitle.textContent = "Ya fue tu cumple, " + C.nombre + " 🎂";
      cumpleLead.textContent = "El " + fechaTxt + " fue tu día y lo seguimos celebrando: quedan " + n + (n === 1 ? " día" : " días") + " de fiesta. Sopla las velas otra vez, que los deseos se pueden repetir.";
    } else {
      badge.textContent = "🎂 " + (n === 1 ? "Falta 1 día" : "Faltan " + n + " días") + " para el cumple de " + C.nombre + " · " + fechaTxt;
      cumpleTitle.textContent = "Ya casi es tu cumpleaños, " + C.nombre + " 🎂";
      cumpleLead.textContent = (n === 1 ? "Falta 1 día" : "Faltan " + n + " días") + " para el " + fechaTxt + ". Dejé el pastel listo: ve encendiendo las velas y pide un deseo antes de tiempo.";
    }
    badge.classList.toggle("hoy", esHoy);
  }
  var cake = $("#cake"), blow = $("#blow"), wish = $("#wish"), wishText = $("#wishText");
  wishText.textContent = C.deseo;
  function setVelas(apagadas) {
    cake.classList.toggle("out", apagadas);
    wish.classList.toggle("show", apagadas);
    blow.textContent = apagadas ? "Encender las velas 🕯️" : "Soplar las velas 🎂";
    blow.setAttribute("aria-pressed", apagadas ? "true" : "false");
    if (apagadas) {
      var r = cake.getBoundingClientRect();
      miniBurst(r.left + r.width / 2, r.top + 28, ["♥", "✦", "✧", "★", "♡"], 26, 125);
      if (document.body.classList.contains("es-cumple")) miniBurst(window.innerWidth / 2, window.innerHeight * 0.4, ["♥", "✦", "★", "✧"], 22, 170);
    }
  }
  blow.addEventListener("click", function () { setVelas(!cake.classList.contains("out")); });
  pintarCumple();
  // En el día del cumpleaños, la primera vez que aparece el pastel: confeti de bienvenida
  if ("IntersectionObserver" in window) {
    var bdayObs = new IntersectionObserver(function (en, o) {
      if (en[0].isIntersecting) {
        o.disconnect();
        if (document.body.classList.contains("es-cumple")) {
          var rc = cake.getBoundingClientRect();
          miniBurst(rc.left + rc.width / 2, rc.top + rc.height / 2, ["♥", "✦", "★", "✧", "♡"], 34, 170);
        }
      }
    }, { threshold: 0.35 });
    bdayObs.observe(cake);
  }

  // ----- Índice de capítulos, progreso de lectura y cambio automático de música -----
  var sections = $$("section.sec");
  var pills = $$(".chapters a");
  var chaptersNav = $(".chapters");
  var progress = $("#progress");
  var lastActive = "";
  // Devuelve la sección que está bajo la línea y (o null si estamos en la portada/cinta)
  function sectionAtPoint(y) {
    var found = null;
    for (var i = 0; i < sections.length; i++) {
      var r = sections[i].getBoundingClientRect();
      if (r.height === 0) continue; // secciones aún ocultas (display:none)
      if (r.top <= y) found = sections[i]; else break;
    }
    return found;
  }
  function updateScrollUI() {
    var doc = document.documentElement;
    var max = Math.max(0, doc.scrollHeight - window.innerHeight);
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (progress) progress.style.transform = "scaleX(" + p + ")";
    if (!started) return;
    var sec = sectionAtPoint(window.innerHeight * 0.45);
    var id = sec ? sec.id : "inicio";
    if (id !== lastActive) {
      lastActive = id;
      pills.forEach(function (a) {
        var on = a.getAttribute("href") === "#" + id;
        a.classList.toggle("active", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
      // Centrar la píldora activa dentro de la barra horizontal de capítulos
      var act = $(".chapters a.active");
      if (act && chaptersNav) {
        var navR = chaptersNav.getBoundingClientRect(), actR = act.getBoundingClientRect();
        var target = chaptersNav.scrollLeft + (actR.left - navR.left) - (navR.width - actR.width) / 2;
        chaptersNav.scrollTo({ left: Math.max(0, target), behavior: reduce ? "auto" : "smooth" });
      }
    }
    var t = sec && sec.getAttribute("data-track");
    if (t && t !== currentTrack) setTrack(t, false);
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; updateScrollUI(); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  updateScrollUI();

  // ----- Revivir (portada) -----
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
    started = true;
    setTrack("drstone", true);
    updateScrollUI();
    setTimeout(updateScrollUI, 80);
    setTimeout(function () { $("#s1").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }, 1400);
  });

  // ----- Tabla periódica: cartas que se voltean -----
  var grid = $("#grid");
  C.elementos.forEach(function (e, i) {
    var b = document.createElement("button");
    b.className = "cell";
    b.type = "button";
    b.innerHTML = '<div class="in"><div class="f"><span class="num">' + (i + 1) + '</span><span class="s">' + e[0] + '</span><span class="n">' + e[1] + '</span></div><div class="b">' + e[2] + '</div></div>';
    b.addEventListener("click", function () { b.classList.toggle("flip"); });
    grid.appendChild(b);
  });

  // ----- Laboratorio de Senku: mezclar los 3 pasos en orden -----
  var labFlask = $("#labFlask"), labMsg = $("#labMsg"), labReset = $("#labReset"), labSteps = $$(".lab-step"), labLv = 0;
  function labPaint() {
    labFlask.style.setProperty("--lv", labLv);
    labSteps.forEach(function (b, i) {
      b.classList.toggle("ok", i < labLv);
      b.disabled = labLv >= 3;
    });
    labReset.hidden = labLv === 0;
    if (labLv === 0) labMsg.textContent = "Elige el paso 1 para empezar el experimento.";
    else if (labLv === 1) labMsg.textContent = "Nivel 1 de 3: el líquido empieza a burbujear.";
    else if (labLv === 2) labMsg.textContent = "Nivel 2 de 3: casi está, falta la chispa.";
    else labMsg.textContent = "¡Reacción completada! Ciencia al 100 %, piedra al 0 %.";
  }
  labSteps.forEach(function (b, i) {
    b.addEventListener("click", function () {
      if (labLv >= 3) return;
      if (i !== labLv) {
        labMsg.textContent = "Ups: la ciencia pide orden. Vuelve al paso " + (labLv + 1) + ".";
        if (!reduce) {
          labFlask.classList.remove("shake");
          void labFlask.offsetWidth;
          labFlask.classList.add("shake");
        }
        return;
      }
      labLv++;
      labPaint();
      var r = labFlask.getBoundingClientRect();
      if (labLv < 3) miniBurst(r.left + r.width / 2, r.top + r.height * 0.35, ["✦", "•", "✧", "○"], 10, 60);
      else miniBurst(r.left + r.width / 2, r.top + r.height / 2, ["✦", "★", "♥", "✧", "•"], 26, 125);
    });
  });
  labReset.addEventListener("click", function () { labLv = 0; labPaint(); });
  labPaint();

  // ----- Murallas de Shingeki: 6 toques a cada una -----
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

  // ----- Medidor: mantener presionado hasta 10 mil millones por ciento -----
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

  // ----- El hechizo de la amistad: mini-juego de 8 chispas (My Little Pony) -----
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

  // ----- Chiikawa: contador de mimos -----
  var mimoBtn = $("#mimoBtn"), mimoNum = $("#mimoNum"), mimoMsg = $("#mimoMsg"), mimoCount = 0;
  mimoBtn.addEventListener("click", function () {
    mimoCount++;
    mimoNum.textContent = mimoCount;
    if (mimoCount === 1) mimoMsg.textContent = "¡Primer mimo recibido! Ya brilla de felicidad.";
    else if (mimoCount === 5) mimoMsg.textContent = "¡Cinco mimos! Se ganó su carita más contenta.";
    else if (mimoCount === 10) mimoMsg.textContent = "¡Diez mimos! Récord oficial de ternura desbloqueado.";
    else if (mimoCount > 10) mimoMsg.textContent = "¡" + mimoCount + " mimos! No hay límite para las cosas ricas.";
    else mimoMsg.textContent = "¡" + mimoCount + " mimos! Sigue así, que apenas calienta.";
    var r = mimoBtn.getBoundingClientRect();
    miniBurst(r.left + r.width / 2, r.top + r.height / 2, ["♥", "✿", "✦", "•", "♡"], 12, 85);
  });

  // ----- Rincón kawaii: ponerle o quitarle el moño a la paleta -----
  var kitty = $("#kitty"), kittyMsg = $("#kittyMsg"), bowBtn = $("#bowBtn");
  bowBtn.addEventListener("click", function () {
    var on = kitty.classList.toggle("with-bow");
    bowBtn.setAttribute("aria-pressed", on ? "true" : "false");
    bowBtn.textContent = on ? "Quitarle el moño" : "Ponerle un moño 🎀";
    kittyMsg.textContent = on ? "¡Moño puesto! Ahora sí está completamente kawaii." : "Moño guardado. La paleta sigue preciosa igual.";
    if (on) {
      var r = $(".kitty-palette").getBoundingClientRect();
      miniBurst(r.right - 22, r.top + 20, ["🎀", "♥", "✦", "✿", "♡"], 18, 100);
    }
  });

  // ----- Galería "Nuestros recuerdos": ahora vive en gallery.js -----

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

  // ----- Carta final: se escribe sola al llegar a la sección -----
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
  }, { threshold: 0.15 }).observe($("#s4"));
})();
