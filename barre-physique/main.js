(function () {
  var BP = window.BP || {};
  var WA = BP.whatsapp || "523318033791";

  function waLink(text) {
    return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
  }

  // Todos los botones de WhatsApp llevan un mensaje listo
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = waLink(a.getAttribute("data-wa"));
    a.target = "_blank";
    a.rel = "noopener";
  });

  // Menú en celular
  var menu = document.getElementById("menu");
  var nav = document.getElementById("nav");
  if (menu && nav) {
    menu.addEventListener("click", function () {
      var open = menu.getAttribute("aria-expanded") === "true";
      menu.setAttribute("aria-expanded", String(!open));
      menu.setAttribute("aria-label", open ? "Abrir menú" : "Cerrar menú");
      nav.classList.toggle("is-open", !open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.setAttribute("aria-expanded", "false");
        menu.setAttribute("aria-label", "Abrir menú");
        nav.classList.remove("is-open");
      }
    });
  }

  // Línea bajo el encabezado al hacer scroll
  var top = document.getElementById("top");
  var onScroll = function () { top.classList.toggle("is-scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var STAR = '<svg viewBox="0 0 24 24"><use href="#i-star"/></svg>';

  // Opiniones (solo 4 y 5 estrellas)
  var list = document.getElementById("reviews-list");
  if (list) {
    var reviews = (BP.opiniones || []).filter(function (r) { return r && r.estrellas >= 4 && r.texto; });
    if (reviews.length) {
      list.innerHTML = reviews.map(function (r) {
        var n = Math.round(r.estrellas);
        return '<article class="review">' +
          '<span class="rating-stars" role="img" aria-label="' + n + ' de 5 estrellas">' + new Array(n + 1).join(STAR) + '</span>' +
          '<blockquote>' + esc(r.texto) + '</blockquote>' +
          '<footer>' + esc(r.nombre || "Alumna") + (r.fecha ? ' <span>' + esc(r.fecha) + '</span>' : '') + '</footer>' +
          '</article>';
      }).join("");
    } else {
      list.innerHTML = '<div class="reviews-empty"><p>Nuestras alumnas nos califican con 4.8 de 5 estrellas en Google Maps. Lee sus opiniones completas y, si ya tomaste clase con nosotras, déjanos la tuya.</p></div>';
      list.style.display = "block";
    }
  }
  var rl = document.getElementById("reviews-link");
  if (rl && BP.mapsUrl) rl.href = BP.mapsUrl;

  // Videos
  var vl = document.getElementById("video-list");
  if (vl) {
    var videos = BP.videos || [];
    if (videos.length) {
      vl.innerHTML = videos.map(function (v) {
        return '<figure><video src="' + esc(v.src) + '"' + (v.poster ? ' poster="' + esc(v.poster) + '"' : '') +
          ' controls playsinline preload="none" muted></video>' +
          (v.titulo ? '<figcaption>' + esc(v.titulo) + '</figcaption>' : '') + '</figure>';
      }).join("");
    } else {
      vl.innerHTML = '<div class="ig-card"><div><strong>Clases, retos y eventos en video</strong>' +
        '<p>Publicamos clases, horarios y eventos todas las semanas en Instagram.</p></div>' +
        '<a class="btn" href="' + esc(BP.instagram || "#") + '" target="_blank" rel="noopener">Ver videos en Instagram</a></div>';
    }
  }

  // Formulario: arma el mensaje y abre WhatsApp
  var form = document.getElementById("form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nombre = form.nombre.value.trim();
      var err = document.getElementById("e-nombre");
      if (!nombre) {
        form.nombre.setAttribute("aria-invalid", "true");
        form.nombre.setAttribute("aria-describedby", "e-nombre");
        err.hidden = false;
        form.nombre.focus();
        return;
      }
      form.nombre.removeAttribute("aria-invalid");
      err.hidden = true;
      var clase = form.clase.value;
      var turno = (form.querySelector('input[name="turno"]:checked') || {}).value || "cualquiera";
      var msg;
      if (/Formación|Mentoría/.test(clase)) {
        msg = "Hola, soy " + nombre + ". Me interesa la " + clase.toLowerCase() + " de Barre Physique. ¿Me compartes la información?";
      } else {
        msg = "Hola, soy " + nombre + ". Quiero agendar mi primera clase gratis de " + clase +
          " en horario de " + turno + ". ¿Qué horarios tienen esta semana?";
      }
      window.open(waLink(msg), "_blank", "noopener");
    });
  }
})();
