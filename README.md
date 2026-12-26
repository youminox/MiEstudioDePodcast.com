# MiEstudioDePodcast.com

Guía técnica en español dirigida a creadores interesados en montar su propio estudio de podcast, entrevistas, streaming y videopodcast 4K. Incluye un **Configurador Interactivo de Estudio y Presupuesto** (por número de participantes, espacio, formato y presupuesto) y comparativas verificadas de micrófonos, interfaces, consolas, auriculares, cámaras 4K, iluminación LED y accesorios en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Vercel ISR (`revalidate = 86400`).
- **Artículos totales:** **300 artículos únicos** (`160 transaccionales` + `140 informativos`, 0% canibalización, 8 clusters temáticos).
- **Imágenes WebP:** **20 fotografías realistas `< 100 KB`** (`840×560`, `gpt-image-2.5-flare`, `quality: "low"`) exclusivamente en 20 artículos transaccionales destacados de la Ola Inicial.
- **Bóveda ISR (`revalidate = 86400`, `$0 USD`):** **60 artículos activos el Día 1 (20%)** + **240 artículos en bóveda (80%)** liberados automáticamente a razón de **2 artículos diarios (60/mes = 20% mensual)** durante 120 días en orden Round-Robin anti-canibalización.
- **Comandos útiles:**
  - `node scripts/manage_vault.mjs status` — Ver estado de artículos activos vs bóveda y calendario mensual.
  - `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda.
  - `node scripts/validate-seo-plan.mjs` — Auditar mapa SEO, subtipos, enlaces cronológicos y 0% canibalización.
  - `node scripts/validate-articles.mjs --require-all` — Validar los 300 artículos en disco (extensión mínima, tablas, tarjetas Amazon y 0 clichés).
  - `node scripts/audit-site.mjs` — Auditoría técnica completa (imágenes, AdSense, Amazon, `/mapa-del-sitio/`, Footer y `/carlos-eden-lingan-borja/`).

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Perú — `info@charlielingan.com`).
