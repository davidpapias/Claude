# Training Teraphy Landing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** One-page, mobile-first site whose every call to action opens WhatsApp (33 2493 2918) with a prefilled booking message.

**Architecture:** Static HTML + CSS + one small JS module, no build step. JS owns WhatsApp URL building and wires every `[data-service]` button plus the booking form. A Playwright script checks behaviour in a real browser.

**Tech Stack:** HTML5, CSS (custom properties, grid), vanilla JS, Google Fonts, Playwright (preinstalled) for tests.

**Spec:** `docs/superpowers/specs/2026-12-09-training-teraphy-landing-design.md`

## Global Constraints
- WhatsApp number in E.164 without plus: `523324932918`; URL base `https://wa.me/523324932918?text=`.
- Message per service: `Hola Citlalli, quiero agendar una cita de <servicio>. Mi nombre es ` (form adds name and preferred time).
- Services, exact labels: Trauma y ortopedia · Pre y postcirugía · Lesiones deportivas · Geriatría · Entrenamiento · Masajes terapéuticos · Nutrición · Nefrología.
- Credential copy: `LFT. Citlalli Pérez Ramírez` · `Cédula PEJ373534`.
- Address: `Emilio Carranza 78, Tlaquepaque Centro, Jalisco`.
- No prices, schedules, testimonials or years-of-experience claims. Form sends nothing to any server.
- All files live under `training-teraphy/`.

## Review Focus
1. Accents and spaces in service names / user name must be URL-encoded (`encodeURIComponent`), not broken. → test in Task 1.
2. Form submitted with empty name must still open WhatsApp (name optional) and not produce "undefined". → test in Task 1.
3. Narrow phones (360px): no horizontal scroll; floating WhatsApp button visible. → test in Task 2.
4. Images load (no 404) and have alt text. → test in Task 2.
5. Links to WhatsApp open in a new tab with `rel="noopener"`. → test in Task 1.

---

### Task 1: WhatsApp booking logic + page skeleton

**Files:**
- Create: `training-teraphy/index.html`, `training-teraphy/main.js`
- Test: `training-teraphy/tests/site.test.js`

**Interfaces:**
- Produces: `window.TT.buildWhatsAppUrl(service: string, name?: string, time?: string) -> string`; any element with `data-service="<label>"` becomes a WhatsApp link for that service; `#booking-form` with fields `name`, `service`, `time`.

- [ ] Step 1: Write `site.test.js` (Node, `require('playwright')`, serves files via `file://`). Assertions:
  - `buildWhatsAppUrl('Lesiones deportivas')` === base + encodeURIComponent('Hola Citlalli, quiero agendar una cita de Lesiones deportivas. Mi nombre es ')
  - `buildWhatsAppUrl('Geriatría','Ana','Mañana')` decodes to text containing `Geriatría`, `Ana`, `Mañana` and no `undefined`.
  - 8 elements `[data-service]` in the services grid, each `href` starts with `https://wa.me/523324932918`, `target=_blank`, rel contains `noopener`.
  - Submitting form with empty name triggers `window.open` with a URL lacking `undefined`.
- [ ] Step 2: Run `node training-teraphy/tests/site.test.js` → FAIL (file missing).
- [ ] Step 3: Implement `main.js` and the HTML skeleton with all sections from the spec.
- [ ] Step 4: Run test → PASS.
- [ ] Step 5: Commit.

### Task 2: Visual design, responsive layout, assets

**Files:**
- Create: `training-teraphy/styles.css`, `training-teraphy/assets/gym.webp` (crop of flyer gym area)
- Modify: `training-teraphy/index.html`
- Test: `training-teraphy/tests/site.test.js` (extend)

- [ ] Step 1: Add assertions: at 360×780 `document.documentElement.scrollWidth <= 360`; `.wa-float` visible; every `<img>` has non-empty `alt` and `naturalWidth > 0`.
- [ ] Step 2: Run → FAIL.
- [ ] Step 3: Write styles per frontend-design direction (blue wall / turquoise palette), crop gym image.
- [ ] Step 4: Run → PASS; take screenshots at 390 and 1280 widths and inspect.
- [ ] Step 5: Commit, push, publish preview artifact.
