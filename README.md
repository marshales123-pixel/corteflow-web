# corteflow-web

Landing institucional de **CorteFlow** ([corteflow.com](https://corteflow.com)), el SaaS de gestión para barberías que desarrollo: turnos, caja y sueldos.

**Demo del producto:** https://barbershopdemo-kappa.vercel.app/
**Caso real en producción:** [The Bulldog Barbershop](https://thebulldogbarbershop.com) — 3 sedes (Olivos, Palermo, Belgrano).

---

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16 (App Router) · TypeScript |
| Estilos | Tailwind CSS v4, con design tokens propios como CSS custom properties |
| Medición | Vercel Web Analytics |
| Deploy | Vercel |

## Decisiones técnicas

**Una sola fuente de verdad para los precios.** Planes, setup y flags viven en `src/lib/precios.ts`. De ahí salen las tarjetas de la sección Planes, la meta description, la imagen para compartir y el JSON-LD de ofertas. Cambiar un precio es editar un archivo, no cinco lugares que después quedan desincronizados.

**SEO estructurado, no solo meta tags.** `src/lib/seo.ts` genera JSON-LD de `Organization`, `WebSite`, `SoftwareApplication` con las ofertas y `FAQPage`. Las FAQ salen de `src/lib/faq.ts`, el mismo array que renderiza la página — así el structured data nunca contradice lo que el usuario lee. Imágenes OG y Twitter generadas en build (`opengraph-image.tsx`), más `sitemap.ts` y `robots.ts`.

**Videos del producto real, grabados automáticamente.** Las demos de la sección "Así reservan tus clientes" se graban con Playwright contra el flujo de reserva real, a 390×844 con dpr 2. El componente `VideoCelular.tsx` no descarga nada hasta que el video entra en viewport, elige MP4 (H.264) o WebM según el navegador, pausa al salir de pantalla y respeta `prefers-reduced-motion` dejando la foto.

**Medición sin cookies ni herramientas pagas.** Cada CTA (`LinkWhatsApp.tsx`) abre WhatsApp con un mensaje distinto y, si el link traía `utm_content`, le suma la referencia de la publicación: la conversión se lee en el propio chat. El HTML estático sale completo y la referencia se agrega al hidratar con `useSyncExternalStore`, sin mismatch.

**Un título por anuncio, sin parpadeo.** `/?a=caja|sueldos|turnos` se resuelve con un rewrite a una página estática por ángulo (`src/app/v/[angulo]`), no cambiando el texto en el navegador. CLS 0 y los `utm_*` intactos.

**Design system propio.** Paleta, tipografías (Sora / DM Sans / JetBrains Mono vía `next/font`) y logo definidos como tokens en `globals.css`, expuestos a Tailwind con `@theme inline`. Incluye desvíos conscientes de contraste documentados para cumplir ratios de accesibilidad.

**Una planilla que se toca.** `Planilla.tsx` muestra con un ejemplo qué pasa cuando falta un corte. El cálculo es una función pura (`src/lib/planilla.ts`), la tabla es una tabla de verdad con botones, y sin JavaScript se lee completa.

**Optimización de assets.** El logo pasó de 322 KB a ~5 KB en WebP procesado con sharp.

## Estructura

```
src/
├── app/            # App Router: página, OG images, sitemap, robots
├── components/     # Landing y sus secciones, LinkWhatsApp, VideoCelular
└── lib/            # precios.ts · planilla.ts · angulos.ts · campania.ts · faq.ts · seo.ts · constants.ts
marketing/
└── instagram-carousel/   # Generador de carruseles 1080×1350 con Puppeteer
```

## Herramienta interna: generador de carruseles

`marketing/instagram-carousel/` arma los posts de Instagram de la marca: HTML autocontenido (fuentes y logo embebidos como data URIs) exportado a PNG de 1080×1350 con Puppeteer sobre Chrome headless. No forma parte del build de la app.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

- Contexto, marca (Brand Book v1.0) y reglas de contenido: `CLAUDE.md`
- Precios: `src/lib/precios.ts` — única fuente
- Preguntas frecuentes: `src/lib/faq.ts` — se usan en la página y en el JSON-LD

## Autor

**Gonzalo Guarnieri** — Olivos, Buenos Aires
Desarrollador full-stack · Next.js · TypeScript · Supabase · Automatización

[LinkedIn](https://www.linkedin.com/in/gonzalo-guarnieri-05477629a/) · marshales123@gmail.com
