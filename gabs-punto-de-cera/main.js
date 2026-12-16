(function () {
  var C = window.GABS, $ = function (s, r) { return (r || document).querySelector(s); };
  var wa = function (txt) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(txt); };

  // Sin número configurado: se ocultan WhatsApp, llamar y el formulario
  if (!C.whatsapp) {
    document.querySelectorAll("[data-wa],#llamar,#llamar-dock,.dock,#reserva,a[href='#reserva']").forEach(function (e) { e.hidden = true; e.style.display = "none"; });
    document.querySelectorAll(".link[data-wa]").forEach(function (e) { e.style.display = "none"; });
  }
  document.querySelectorAll("[data-wa]").forEach(function (a) { a.href = wa(a.getAttribute("data-wa")); a.target = "_blank"; a.rel = "noopener"; });
  var tel = "tel:" + (C.telefono || "").replace(/[^+\d]/g, "");
  ["llamar", "llamar-dock"].forEach(function (id) { var e = document.getElementById(id); if (e) e.href = tel; });
  $("#como-llegar").href = C.mapsUrl; $("#leer-todas").href = C.mapsUrl; $("#ig").href = C.instagram;

  // Menú móvil
  var burger = $("#burger"), nav = $("#nav");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", function (e) { if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });
  var top = $("#top"); addEventListener("scroll", function () { top.classList.toggle("scrolled", scrollY > 8); }, { passive: true });

  // Abierto / cerrado según hora de Guadalajara
  var h = { 1: [570, 1140], 2: [570, 1140], 3: [570, 1140], 4: [570, 1140], 5: [570, 1140], 6: [600, 840] };
  try {
    var p = new Intl.DateTimeFormat("en-US", { timeZone: "America/Mexico_City", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
    var g = function (t) { return p.filter(function (x) { return x.type === t; })[0].value; };
    var dia = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[g("weekday")];
    var min = (parseInt(g("hour"), 10) % 24) * 60 + parseInt(g("minute"), 10), r = h[dia], el = $("#estado");
    if (r && min >= r[0] && min < r[1]) { el.textContent = "Abierto ahora"; el.className = "estado on"; }
    else { el.textContent = "Cerrado ahora · escríbenos y te respondemos"; el.className = "estado off"; }
  } catch (e) {}

  // Reseñas (solo 4 y 5 estrellas)
  var star = '<svg><use href="#i-star"/></svg>', box = $("#reviews-list");
  C.opiniones.filter(function (o) { return o.estrellas >= 4; }).forEach(function (o) {
    var f = document.createElement("figure"); f.className = "review";
    var s = ""; for (var i = 0; i < o.estrellas; i++) s += star;
    f.innerHTML = '<div class="stars" aria-label="' + o.estrellas + ' de 5 estrellas">' + s + '</div><blockquote></blockquote><figcaption><b></b><span></span></figcaption>';
    f.querySelector("blockquote").textContent = o.texto;
    f.querySelector("b").textContent = o.nombre; f.querySelector("span").textContent = o.cuando + " · Google";
    box.appendChild(f);
  });

  // Videos: no se descargan hasta que la persona pulsa
  var vl = $("#video-list");
  C.videos.forEach(function (v) {
    var d = document.createElement("div"); d.className = "video";
    d.innerHTML = '<button class="vbtn" aria-label="Reproducir: ' + v.titulo + '"><img src="' + v.poster + '" alt="" loading="lazy" width="540" height="960"><span class="play"><svg><use href="#i-play"/></svg></span></button><p></p>';
    d.querySelector("p").textContent = v.titulo;
    d.querySelector(".vbtn").addEventListener("click", function () {
      var vid = document.createElement("video"); vid.src = v.src; vid.poster = v.poster; vid.controls = true; vid.playsInline = true; vid.autoplay = true;
      this.replaceWith(vid); vid.play && vid.play().catch(function () {});
    });
    vl.appendChild(d);
  });

  // Formulario → WhatsApp
  $("#form").addEventListener("submit", function (e) {
    e.preventDefault();
    var n = $("#f-nombre").value.trim(), err = $("#f-err");
    if (!n) { err.hidden = false; $("#f-nombre").focus(); return; } err.hidden = true;
    var z = $("#f-zona").value.trim(), s = $("#f-serv").value.toLowerCase();
    var t = "Hola, soy " + n + ". Me interesa " + (s.indexOf("no sé") === 0 ? "que me orienten entre cera y láser" : s) + (z ? " en " + z : "") + ". ¿Qué horarios tienen esta semana?";
    window.open(wa(t), "_blank", "noopener");
  });
})();
