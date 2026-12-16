// Todo lo que cambia con el tiempo vive aquí: teléfono, reseñas y videos.
window.GABS = {
  // Pendiente: poner aquí el WhatsApp de Gaby (formato 52 + 10 dígitos, ej. "5233XXXXXXXX").
  // Mientras esté vacío, la página oculta los botones de WhatsApp, llamar y el formulario.
  whatsapp: "",
  telefono: "",
  mapsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJkWmObpWtKIQREXJ4pRClHQU",
  instagram: "https://www.instagram.com/gabspuntodep/",
  rating: "4.9",
  totalOpiniones: 69,
  // Reseñas de Google Maps (capturas del 16 dic 2026). Agrega más aquí con el mismo formato.
  opiniones: [
    { nombre: "Fernanda Muñoz", estrellas: 5, cuando: "hace un año",
      texto: "El mejor lugar para depilarte, tanto con cera como láser, Gaby es la mejor en lo que hace, súper recomendado!!" },
    { nombre: "Mariela Isabel Corona Govea", estrellas: 5, cuando: "hace un año",
      texto: "Excelente servicio de Gaby. Limpieza y sobre todo la confianza con la que te atiende." },
    { nombre: "Anais Borrego Moreno", estrellas: 5, cuando: "hace 5 meses",
      texto: "EXCELENTE ATENCION Y SERVICIO ya sea con cera o laser. Amo ir a este lugar." },
    { nombre: "Ma. Del Sol C. V.", estrellas: 5, cuando: "hace un año",
      texto: "Muy profesional!! Limpieza, puntualidad un rato de relajación en un ambiente agradable ✨💕 súper recomendable ⭐⭐⭐⭐⭐" },
    { nombre: "Alejandra Camacho Rodriguez", estrellas: 5, cuando: "hace 4 años",
      texto: "Execelente lugar, Gaby la mejor y más atenta, super buena en lo que hace, lo recomiendo 100%" },
    { nombre: "Stephanie Ruvalcaba", estrellas: 5, cuando: "hace 3 años",
      texto: "Súper recomendable el lugar. Y Gaby es súper amable y te hace sentir cómoda desde la primera vez que vas…" }
  ],
  videos: [
    { src: "assets/video/v2.mp4", poster: "assets/video/v2.webp", titulo: "Gaby: si batallas con rasurarte" },
    { src: "assets/video/v1.mp4", poster: "assets/video/v1.webp", titulo: "Así se ve una sesión de láser en cabina" },
    { src: "assets/video/v3.mp4", poster: "assets/video/v3.webp", titulo: "Una clienta cuenta su experiencia" }
  ]
};
