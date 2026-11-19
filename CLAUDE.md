# CLAUDE.md — dirasmart-clone-replica

Sitio web público de **DiraSmart** (https://dirasmart.com), empresa de domótica/automatización en Panamá.
Responder siempre en **español**. El usuario trabaja desde el celular vía Remote Control; el repo vive en la VM
`claude-vm` (`/home/claude/Otros/dirasmart-clone-replica`).

## ⚠️ Dos asistentes tocan este repo: sincronizar SIEMPRE antes de trabajar
- Además de Claude (VM Linux), **ChatGPT/Codex trabaja desde Windows** (`C:\Users\jbran\...`) y hace push directo a
  `origin/main` (https://github.com/DiraSmart/dirasmart-clone-replica). Ninguno ve los cambios del otro hasta
  que están en GitHub.
- **Antes de editar, compilar o desplegar: `git fetch` + `git pull --ff-only`.** El 2026-11-19 un deploy desde la
  VM sin sincronizar pisó en producción el rediseño de Premium que Codex había publicado el 2026-11-18; hubo que
  redesplegar. No repetir.
- Al terminar: commit + push a `main` de todo lo que deba conocer el otro asistente (código, docs, material
  comercial). Si no está en GitHub, para el otro no existe.
- Conservar los cambios locales existentes y revisar `git diff` antes de integrarlos.
- Antes de modificar la página Premium, leer `docs/premium-publicado-2026-11-18.md` (archivos, decisiones
  aprobadas y despliegue vigente).
- La guía de marca y el archivo creativo (publicaciones, reels, guiones, catálogos, versiones anteriores) están en
  el repositorio privado https://github.com/DiraSmart/dirasmart-content-skill. Usar la skill `dirasmart-content`
  cuando esté instalada y el trabajo sea de contenido de DiraSmart.

## Propósito e idea
- Sitio de marketing + captación de leads (WhatsApp y formularios) para DiraSmart. No es una app de Home Assistant
  ni integración: es la web comercial (React SPA prerenderizada, servida por un Cloudflare Worker).
- Público: residencial (casas/apartamentos) y comercial (hoteles, oficinas, comercios, edificios, clínicas, gimnasios).
- Objetivo actual fuerte: **SEO + AEO** — que Google y los asistentes de IA recomienden a DiraSmart cuando alguien
  pregunta por "casa inteligente / hoteles / comercios / edificios en Panamá".
- Posicionamiento que debe ser consistente en todo el sitio, schema, `llms.txt` y markdown:
  - **KNX Partner certificado** (desde 2026-04-25). KNX = sistema **descentralizado** (sin controlador central),
    contrastado con Control4 / Crestron / Savant.
  - **Procesamiento 100% local** (no depende de la nube/internet).
  - Precio "**gama media y alta**", sin publicar cifras.
  - Mercados: hogares + hoteles + comercios + oficinas + edificios. BMS/BACnet para comercial. NETx Automation
    corresponde a hoteles y edificios, no a residencial.
  - `/premium` = los **mismos productos enterprise** que se instalan en hoteles (KNX, Basalte, Gira, Jung, pantallas
    táctiles) ofrecidos a residencial. NO es un "servicio premium" ni una sub-marca. Shabbat no es exclusivo de premium.
- En Panamá **WhatsApp es el canal de venta dominante**, incluso en high-ticket: nunca esconderlo.

## Estado actual (nov 2026)
- En producción. ~295 commits en `main`.
- **2026-11-18 (Codex):** rediseño de `/premium` (`Premium.tsx` + `PremiumResidential.tsx` +
  `premium-residential.css` + `premiumFaq.ts`, fotos en `public/premium/residencial/`). Ver
  `docs/premium-publicado-2026-11-18.md`. PRs #2 y #3: SEO de la home para Panamá y respuestas a crawlers
  (`scripts/check-worker-seo.mjs`).
- **2026-11-19 (Claude):** Microsoft Clarity instalado (proyecto "Dirasmart", ID `zfueh29nzu`, cuenta
  info@dirasmart.com), cargador diferido en `index.html` junto a GA4 `G-Q7FJ139SV8`, desactivado en localhost.
- Material comercial en `folleto-comercial/`: folleto PDF, `presentacion-hoteles/` (decks PPTX/PDF de hoteles,
  KNX + NETx, versión premium de 11 slides y versión larga de 22) y `stickers-whatsapp/` (28 stickers con el logo,
  generador `make.py`, paquete `.wastickers`).
- El usuario **rechazó 3 rediseños** de la home (sept 2026): el sitio se queda con el diseño actual. No proponer
  rediseños sin que lo pida; si lo pide, primero pedir 2–3 sitios de referencia y fotos reales.
- 28 posts de blog (ES+EN), páginas `/`, `/about`, `/comercial`, `/premium`, `/reviews`, `/blog`, `/blog/:slug`
  y sus equivalentes `/en/...`.
- Reseñas Google: 15, rating 5.0 (fuente única `src/data/testimonials.ts`, `GOOGLE_RATING`).
- Redes: solo publicaciones orgánicas en Instagram. **Nunca crear anuncios ni pauta pagada** salvo petición expresa.

## Stack
- Vite 6 + React 18 + TypeScript + React Router 6. Tailwind 3 + shadcn/ui (Radix). Origen: plantilla **Lovable**
  (el `README.md` es el genérico de Lovable; `lovable-tagger` solo en modo dev).
- Animación: CSS propio (`data-reveal`) + framer-motion (chunk aparte `animation`); three/@react-three instalados.
- Fuentes self-hosted vía `@fontsource` (Poppins, Geist, Fraunces) — no usar links a Google Fonts.
- Prerender con Puppeteer (`scripts/prerender.js`). Deploy en **Cloudflare Workers** (`wrangler.jsonc`, worker
  `dirasmart-clone-replica`, assets desde `dist/`). `wrangler` no está en package.json: se usa vía `npx wrangler`.
- Analítica: GA4 y Microsoft Clarity, ambos cargados tras `load` + idle desde `index.html`.
- Hay `bun.lockb` y `package-lock.json`; los scripts usan npm.

## Estructura
```
src/
  pages/        Index, About, Commercial, Premium (+ PremiumResidential), Reviews, Blog, BlogPost, NotFound
  components/   secciones de la home (Hero, FAQSection, TestimonialsCarousel, HomeAutomationSolutions, ...),
                DynamicHead (meta + JSON-LD), premium/ (secciones de /premium), ui/ (shadcn)
  contexts/LanguageContext.tsx   i18n ES/EN (textos de la home, incl. faq.q1..q14)
  data/         pageMeta.ts (títulos/descripciones), pageMarkdown.ts (markdown por página para IA),
                blogPosts.ts + posts/*.ts (un archivo por post, ES+EN), blogMetaTitles.ts, testimonials.ts,
                premiumFaq.ts, homeAutomation.ts
  lib/reveal.ts revealDelay() para animaciones escalonadas
worker/index.ts Cloudflare Worker: allowlist de rutas, redirects 301, markdown para IA, /llms-full.txt
scripts/        prerender.js, indexnow.mjs, validate-schema.mjs, check-worker-seo.mjs,
                optimize-images/convert-to-webp/generate-blog-images
public/         sitemap.xml, robots.txt, llms.txt, _headers, <32hex>.txt (clave IndexNow), imágenes blog/comercial/premium
docs/           premium-publicado-2026-11-18.md (registro del Premium vigente), aeo-monitoreo.md (15 prompts
                mensuales de visibilidad IA), citaciones-locales.md (NAP + directorios), social-media-templates.md,
                superpowers/specs/ (spec del folleto)
folleto-comercial/  folleto PDF (HTML + generate-pdf.cjs), presentacion-hoteles/ (PPTX), stickers-whatsapp/
tmp/            scripts sueltos de screenshots (shot*.mjs), no son parte del sitio
```

## Comandos
- `npm install` · `npm run dev` (Vite en puerto 8080) · `npm run lint`
- `npm run build` = `vite build` + prerender Puppeteer (`build:no-prerender` para saltarlo)
- `npm run validate:seo` — valida JSON-LD en vivo + largo de títulos/descripciones (límites 65/160)
- `npm run deploy` = build + `wrangler deploy` + envío IndexNow. La VM tiene sesión OAuth de wrangler en
  `~/.config/.wrangler/config/default.toml` (desde 2026-11-19); si caduca, `wrangler login` espera solo 2 min, así que
  con el usuario en el celular hay que canjear el código PKCE a mano con curl + User-Agent `wrangler/…`.
- **No hay tests automatizados.** Verificar con build, lint y `curl -sI https://dirasmart.com/<ruta>` (debe dar 200).

## Worker (crítico)
- `VALID_ROUTES` / `VALID_PREFIXES`: cualquier ruta fuera de la allowlist devuelve **410 Gone** (Google la desindexa).
- `PERMANENT_REDIRECTS`: 301 desde URLs viejas de WordPress/WooCommerce y slugs antiguos.
- Con `Accept: text/markdown` sirve `pageMarkdown.ts` / el post en markdown; `/llms-full.txt` es dinámico
  (páginas + todos los posts). `llms.txt`, `llms-full.txt` y la clave IndexNow van con noindex.

## Convenciones y checklists
- **Página nueva `/foo`**: ruta en `src/App.tsx` (`/foo` y `/en/foo`) → `STATIC_PAGES` en `scripts/prerender.js` →
  `public/sitemap.xml` (ambos idiomas) → meta en `src/data/pageMeta.ts` → `/foo` y `/en/foo` en `VALID_ROUTES` del worker.
- **Post nuevo**: archivo en `src/data/posts/` + `blogPosts.ts` + `BLOG_SLUGS` en prerender + sitemap.
  `<title>` = título solo si >52 caracteres, si no `título · DiraSmart`.
- **FAQ**: el texto visible y el FAQPage JSON-LD de `DynamicHead.tsx` deben ser idénticos (home: LanguageContext;
  `COMMERCIAL_FAQ` en Commercial.tsx; `premiumFaq.ts` para Premium). Si el dato es nuevo, actualizar también
  `pageMarkdown.ts` y `public/llms.txt`.
- `index.html` tiene copia estática de meta de "/" ES y el AggregateRating/Review JSON-LD (regenerado por script,
  no a mano); al cambiar el número de reseñas actualizar `GOOGLE_RATING` y `index.html`.
- Animaciones: grids nuevos con `data-reveal style={revealDelay(i)}`; easing `--ease-out-strong`/`--ease-in-out-strong`.
  El prerender quita la clase `js-reveal` para que el HTML estático muestre todo.
- Alias `@/` → `src/`. Todo texto visible en ES y EN.
- **Mostrar primero** cambios de copy/UI (diff u opciones numeradas) y esperar confirmación; cambios mecánicos o
  deploys ya aprobados pueden ir directo.
- Usar las skills de diseño instaladas (frontend-design, ui-ux-pro-max, web-design-guidelines, motionsites-web-builder)
  para trabajo visual.
- Folletos y presentaciones: estética editorial luxury (Architectural Digest / B&O), fotos reales de producto
  recortadas sin fondo, decks cortos; no usar las fotos stock de `/public/comercial`. Generadores en
  `folleto-comercial/presentacion-hoteles/build-pptx-premium.js` y `folleto-comercial/stickers-whatsapp/make.py`.

## Integraciones externas
- Cloudflare Workers (hosting/edge) y Cloudflare AI Audit; IndexNow (Bing y otros).
- Web3Forms para los formularios de contacto (/comercial, /premium); enlaces `wa.me` a WhatsApp.
- Google Business Profile (reseñas; perfil verificado en sept 2026), Google Search Console, Bing Webmaster Tools,
  GA4, Microsoft Clarity (clarity.microsoft.com, proyecto Dirasmart).
- Home Assistant / Zigbee / ESPHome / KNX aparecen solo como **contenido** (servicios que vende DiraSmart);
  este repo no se conecta a ninguno.

## Pendientes conocidos
- El usuario debe entregar fotos reales de producto KNX/instalaciones (para /comercial y folletos).
- Registro manual en directorios locales (`docs/citaciones-locales.md`).
- Monitoreo mensual de visibilidad en IA (`docs/aeo-monitoreo.md`).
- Revisar grabaciones y mapas de calor de Clarity tras 2–3 semanas y ajustar CTAs.
- Rama `redesign-active` (rediseño rechazado, nunca mergeada): borrar o reaprovechar solo si el usuario lo pide.
- `README.md` sigue siendo el de Lovable (desactualizado).

## Preguntas abiertas
- ¿Se sigue usando Lovable para editar, o el repo ya es 100% local/GitHub?
- De los testimonios marcados `direct`, ¿cuáles ya son reseñas de Google?
- ¿Se usa `bun` o solo npm? (hay ambos lockfiles).
- Ramas remotas `redesign/interactive-home-commercial`, `seo/homepage-panama`, `seo/search-console-2026-11-10`:
  confirmar con el usuario cuáles están ya integradas o descartadas.
