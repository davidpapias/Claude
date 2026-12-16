/*
  CONTENIDO EDITABLE DE LA PÁGINA
  --------------------------------
  Aquí se agregan las opiniones de Google y los videos sin tocar el HTML.
  Mientras las listas estén vacías, la página muestra un acceso directo
  a Google Maps y a Instagram en su lugar.

  OPINIONES (solo de 4 y 5 estrellas, copiadas tal cual de Google Maps):
    { nombre: "Nombre como aparece en Google", estrellas: 5, texto: "Texto de la opinión", fecha: "hace 2 meses" }

  VIDEOS (archivos .mp4 dentro de assets/video/, verticales 9:16 de preferencia):
    { src: "assets/video/clase-barre.mp4", poster: "assets/img/clase-barra.webp", titulo: "Clase de barre" }
*/
window.BP = {
  whatsapp: "523318033791",
  telefono: "+523318033791",
  mapsUrl: "https://maps.google.com/?cid=6659332529585514589",
  instagram: "https://www.instagram.com/barrephysiqueguadalajara/",
  facebook: "https://www.facebook.com/BarrePhysiqueGDL/",

  totalOpiniones: 42,

  // Copiadas de Google Maps (capturas del 16 de diciembre de 2026).
  // Las que Google corta con "Más" terminan en la última frase completa.
  opiniones: [
    {
      nombre: "Deli Alexandra GB",
      estrellas: 5,
      fecha: "hace 3 meses",
      texto: "Me encanta ir al estudio a hacer ejercicio todos los días, es una comunidad muy bonita y te hacen sentir bienvenida. Cuando inicié hace tres meses, llevaba 3 meses de haber tenido una cesárea y me ayudaron a recuperarme más rápido haciendo ejercicio y mejorando mi físico incluso me siento muchísimo mejor que como me veía y sentía antes de estar embarazada, soy más flexible, fuerte y me siento más tonificada 🫶🏻✨💖 Vengan, no se van a arrepentir"
    },
    {
      nombre: "Andrea Azamar",
      estrellas: 5,
      fecha: "hace 6 meses",
      texto: "Me encanta!! Definitivamente es un lugar muy especial y único!! No sólo trabajas y fortaleces tu cuerpo, también la mente y la energía 🤍 He aprendido muchísimo, ganado fuerza, flexibilidad, conocimientos sobre el ballet, posturas e infinidad de cosas 🤍 Rosi, David y Eduardo son excelentes maestros ✨ Que te retan cada día y cada clase a dar tu máximo hasta que lo logras! Nunca es tarde para empezar 🤍 Amo este lugar!!"
    },
    {
      nombre: "Valeria Sahagun",
      estrellas: 5,
      fecha: "hace 6 meses",
      texto: "De los mejores estudios en Guadalajara para practicar barre, ballet, flexibilidad. Rosy tiene mucha experiencia y es extremadamente profesional. Cuida cada detalle de la práctica y del espacio."
    },
    {
      nombre: "Viridiana Camacho Espinosa",
      estrellas: 5,
      fecha: "hace 10 meses",
      texto: "Tengo casi 3 años haciendo barre alternando clases con Rosi y David! Excelentes coach con diferentes estilos pero padrísimas las clases!"
    },
    {
      nombre: "Marisol Villarreal",
      estrellas: 5,
      fecha: "hace un mes",
      texto: "El lugar es precioso, mi hija está encantada. Además venden un delicioso té"
    }
  ],

  videos: []
};
