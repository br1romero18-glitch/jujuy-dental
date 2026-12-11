# Jujuy Dental: guía rápida del proyecto

Sitio de una sola página para una clínica odontológica en Jujuy. Next.js (App Router) + TypeScript + Tailwind + Framer Motion + Lucide.

## Dónde editar qué
- **Datos y textos:** `src/data/clinicData.ts` (WhatsApp, teléfono, dirección, horarios, Instagram, servicios, testimonios, FAQ, rutas de medios). Los componentes solo leen este archivo.
- **Videos y fotos:** `public/media/`
  - `hero/` video de fondo (`hero.mp4`) y `poster.svg` de respaldo
  - `before-after/` pares del comparador (agregar pares en `clinicData.media.beforeAfter`)
  - `clinic/` fotos del equipo y consultorio
  - `brand/` logo y favicon
- **Colores y fuentes:** `tailwind.config.ts` y `src/app/layout.tsx`.

## Estructura
- `src/app/` layout y página (`page.tsx` ensambla las secciones)
- `src/components/` Navbar, Hero, BeforeAfterSlider, Services, About, Testimonials, Faq, Footer, FloatingWhatsApp
- `src/components/ui/` Button, Reveal (animación al scroll), SectionTitle, Icons
- `src/lib/whatsapp.ts` arma los enlaces de WhatsApp y Google Maps

## Flujo de trabajo
1. `npm install` (primera vez) y `npm run dev`, luego probar en http://localhost:3000
2. Antes de subir: `npm run build` debe terminar sin errores.
3. Recién ahí: `git push` a GitHub (Vercel despliega solo).

## Pendientes antes de publicar
- Reemplazar los datos de ejemplo (teléfono, dirección, horarios, `siteUrl`) por los reales.
- Reemplazar testimonios de ejemplo por opiniones reales con permiso de cada paciente.
- Subir el video real y las fotos reales. Comprimir el video (idealmente menos de 5 MB, 1080p máximo).
