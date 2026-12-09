# Training Teraphy — página web para agendar citas

## Intención
Página de una sola vista para la clínica de fisioterapia Training Teraphy
(Tlaquepaque Centro) de la LFT. Citlalli Pérez Ramírez. **Objetivo único: que el
visitante agende una cita por WhatsApp.** Todo lo demás (servicios, perfil,
ubicación) existe para dar confianza y empujar a ese botón.

## Datos confirmados (flyer y foto de la usuaria)
- LFT. Citlalli Pérez Ramírez — Cédula PEJ373534
- Fisioterapia y rehabilitación en: Trauma y ortopedia · Pre/postcirugía ·
  Lesiones deportivas · Geriatría · Entrenamiento · Masajes terapéuticos
- Otros servicios: Nutrición · Nefrología
- Emilio Carranza 78, Tlaquepaque Centro · Tel/WhatsApp 33 2493 2918
- Instagram @trainingteraphy · @citlalli.fisio_atomica · Facebook Training Teraphy
- Frase: "Recupera la confianza en tu cuerpo"
- Identidad: azul/turquesa, logo con corredor, muro azul "Training Teraphy"

## Metas
- CTA de WhatsApp visible en todo momento (encabezado + botón flotante en móvil).
- Cada servicio con su propio botón "Agendar" que abre WhatsApp con mensaje
  prellenado: "Hola Citlalli, quiero agendar una cita de <servicio>. Mi nombre es ".
- Mini formulario opcional (nombre, servicio, horario preferido) que solo arma
  el mensaje de WhatsApp — no envía datos a ningún servidor.
- Móvil primero (la mayoría llegará desde Instagram/Facebook).
- Mostrar credencial (cédula) para generar confianza.

## No-metas
- Sin calendario de disponibilidad, pagos ni backend.
- Sin precios ni horarios (no los tenemos; se dejan como "consulta por WhatsApp").
- Sin reseñas inventadas.

## Anti-metas
- Que el visitante tenga que buscar cómo contactar.
- Inventar datos (precios, horarios, testimonios, años de experiencia).

## Enfoques considerados
1. **WhatsApp con mensaje prellenado — elegido por la usuaria.** Lo que el
   público ya usa; cero mantenimiento; Citlalli confirma la cita.
2. Fresha — descartado: datos inconsistentes en la ficha, no confirmado que se use.
3. Formulario con backend — descartado: requiere servicio externo, más lento.

## Decisiones de construcción (mías)
- HTML + CSS + JS sin dependencias ni build, en `training-teraphy/`
  (el repo ya contiene otra app en la raíz).
- Fotos: `assets/citlalli.webp` (perfil) y recorte del gimnasio de `assets/flyer.webp`.
- Tipografía con Google Fonts; paleta derivada del azul del muro y el turquesa del flyer.
- Secciones: Encabezado → Hero (frase + foto + CTA) → Servicios (8 tarjetas con
  "Agendar") → Sobre Citlalli → Cómo funciona (3 pasos) → Agenda (mini formulario)
  → Ubicación (mapa embebido de Google) → Pie con redes.
- SEO local básico (title, meta description, datos estructurados `Physiotherapy`).

## Pendiente para la clínica
- Horarios de atención y, si se desea, precios.
- Confirmar que 33 2493 2918 es el WhatsApp.
