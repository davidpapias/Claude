# Fisiohab — Sistema de diseño (MASTER)

Fuente de verdad visual del sitio. Generado con la skill **ui-ux-pro-max** (`--design-system`, variance 4, motion 4, density 3) y ajustado a la identidad real de la marca, tomada de la fachada de la sucursal Tonalá.

## Producto
- **Tipo:** clínica local de fisioterapia, rehabilitación, masajes y tratamientos estéticos.
- **Público:** pacientes con dolor o lesiones, pacientes pre y postoperatorios, deportistas, adultos mayores y sus familias.
- **Objetivo principal:** que el visitante agende una cita (WhatsApp o llamada) y encuentre su sucursal.

## Patrón de página (de la skill)
Hero + prueba social + CTA. El CTA va en el hero (y fijo en móvil) y se repite después de la prueba social.

Orden de secciones: Hero → ¿Qué te duele? (tratamientos) → Masajes y estéticos → Cómo trabajamos → Prueba social (calificación de Google) → Sucursales y horarios → Galería → CTA final → Pie de página.

> Regla: **no se inventan testimonios**. Hasta tener reseñas reales y autorizadas, la prueba social es la calificación de 5.0 en Google con un enlace a la ficha.

## Color
La paleta de la skill (cian genérico) se sustituyó por los colores de la marca, medidos en la foto de la fachada.

| Token | Hex | Uso | Contraste |
|---|---|---|---|
| `--brand-teal` | `#00A07F` | Turquesa de la marca: logotipo, formas decorativas, íconos grandes | 3.3:1 sobre blanco, **no usar para texto** |
| `--primary` | `#007A63` | Botones, enlaces, texto acentuado | 5.3:1 sobre blanco ✔ |
| `--primary-hover` | `#006B57` | Hover/activo de botones | 6.5:1 ✔ |
| `--slate` | `#323F48` | Gris pizarra de la marca: texto principal, onda oscura, pie | 10.8:1 ✔ |
| `--mint` | `#7FE0C8` | Acento sobre fondos pizarra | 6.9:1 sobre pizarra ✔ |
| `--muted` | `#5B6B75` | Texto secundario | 5.5:1 ✔ |
| `--bg` | `#FFFFFF` | Fondo | |
| `--bg-soft` | `#F3F8F6` | Secciones alternas y tarjetas | |
| `--border` | `#DCE8E4` | Bordes suaves | |

## Tipografía
- **Títulos:** Outfit 600/700, geométrica como el logotipo.
- **Cuerpo:** Atkinson Hyperlegible 400/700, la recomendación de la skill para salud y accesibilidad, muy legible para adultos mayores.
- Base de 17 px e interlineado de 1.6. Nunca menos de 14 px.

## Forma y estilo
- Estilo "soft UI" con sombras suaves y esquinas de 16 px. Del neumorfismo sugerido por la skill solo se toma la suavidad; se descarta el relieve de bajo contraste por accesibilidad.
- **Motivo de marca:** la onda pizarra y el círculo punteado de la fachada se usan como separadores y marcos de imagen.
- Íconos SVG de trazo, al estilo Lucide, de 1.75 px. Nada de emojis.

## Espaciado (densidad 3, amplio)
`--space-1` 4px · `--space-2` 8px · `--space-3` 16px · `--space-4` 24px · `--space-5` 40px · `--space-6` 64px · `--space-7` 96px

## Movimiento
- Aparición escalonada suave al hacer scroll: 300–450 ms, de opacidad 0 a 1 con un desplazamiento de 16 px.
- Transiciones de hover de 150–250 ms.
- Se respeta `prefers-reduced-motion`.

## Lista de verificación antes de entregar
- [ ] Contraste de texto ≥ 4.5:1
- [ ] Foco visible en todos los elementos interactivos
- [ ] Objetivos táctiles ≥ 44×44 px
- [ ] Sin scroll horizontal en 375 / 768 / 1024 / 1440 px
- [ ] Imágenes con `alt`, `width`/`height` y carga diferida
- [ ] `prefers-reduced-motion` respetado
