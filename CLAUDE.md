# CorteFlow Web — Contexto del proyecto

## Qué es esto

Landing page institucional de **CorteFlow** — SaaS de gestión para barberías argentinas.
Esta web presenta el producto, los planes y permite que barberías interesadas contacten al desarrollador.

## Stack

- Next.js 16.4.5 App Router + TypeScript + Tailwind CSS v4 (misma versión que barbershop-ms; leer `node_modules/next/dist/docs/` antes de tocar APIs de Next)
- Vercel Web Analytics (`@vercel/analytics` fijo en **1.3.2**: desde 1.4 npm corta con ERESOLVE por un peer de SvelteKit)
- Deploy en Vercel
- Dominio: corteflow.com

## Sobre CorteFlow

**Producto:** Sistema de gestión SaaS para barberías
**Fundador:** Gonzalo Guarnieri — Olivos, Buenos Aires
**Demo live:** https://barbershopdemo-kappa.vercel.app/

**Qué resuelve (solo lo que el sistema hace HOY, revisado el 28/12/2026 — la landing no promete nada que no exista):**
- La caja: planilla de papel cargada de una sola vez, en una pantalla (y la planilla imprimible), cierre del día con arqueo, sueldos y comisiones calculados, pagar la quincena junta, préstamos a barberos y retiros del dueño aparte, ganancia del mes separada en efectivo y Mercado Pago (es la cuenta del mes: NO decir que es el saldo del cajón o de la cuenta), precio de lista y descuento en efectivo (también por día y por fecha), propinas por MP, venta de productos con stock (con el corte o sueltos), totales por monotributo (NO factura en ARCA)
- Reservas: web propia con la marca de la barbería (+ página SEO por sucursal), turno en 4 pasos, confirmación en pantalla + "Agregar al calendario", "Mis turnos" (cancelar/cambiar con el teléfono), reserva para dos, cumpleaños, atención sin turno, tienda (el cliente reserva el producto en la web y lo retira y paga en el local; sin envíos ni pago online)
- Clientes que vuelven: tarjeta del cliente en su celu con QR (sellos o puntos, por sede; con puntos, el que vuelve antes suma más), "Les toca volver" (aviso A MANO por WhatsApp), botón para pedir reseña + cartel QR, canal de cada reserva, mapa de ocupación, estadísticas
- Equipo y sedes: panel del barbero desde el celu, barberos que se pasan turnos y cargan gastos (por sede), permisos por rol, control de carga, auditoría, franquiciados, código en el celu además de la clave

⚠️ **NO prometer:**
- **Cobro con QR de Mercado Pago desde el sistema**: no se ofrece. No se nombra en la página.
- **WhatsApp automático incluido** (confirmación, recordatorio, asistente que saca turnos, campañas, "te extrañamos"): en prueba en The Bulldog, no incluido en los planes. Lo único permitido es la respuesta de la FAQ ("hoy no va incluido").
- Seña online, facturación en ARCA, app de tienda ("app" = web desde el celu), envíos de productos.
- Plazos de puesta en marcha ("48 hs"), "lo resuelvo el mismo día", ni nada sobre el dominio si el cliente se va.
- "5 minutos" para la planilla (no está medido: "en una pantalla"), "el más elegido" (inventado), "sin contrato" (decir "sin permanencia": se avisa con 30 días), "la mensualidad se paga sola", urgencias o cupos.
- "Los barberos no ven la caja" o "cada uno ve solo lo suyo" como regla fija: lo que ve cada barbero (solo sus turnos o toda la agenda) lo elige el dueño. La ganancia del mes la ve solo el dueño; el encargado ve la caja y los gastos de su sede.
- Que el aviso de la caja vea otra cosa que efectivo: compara la caja del papel con los cortes en efectivo. Un QR de más no lo nota.
- "A medida" o "100 % personalizable". Sí se dice que se arma para cada barbería: logo y color, servicios, precios por sede y por día, horarios, porcentaje de cada barbero y permisos. NO decir que se ajustan el plus del encargado ni el de los feriados.
- Links a `/reservar` de The Bulldog: un visitante podría sacar un turno real. Se muestran los videos y la home.
- Nombres, teléfonos ni montos reales de The Bulldog.

**Tono:** en plural ("te lo dejamos", "te exportamos", "nos escribís"), salvo el bloque de contacto ("Hablá directo con Gonzalo").

**Precios por medio de pago (Ley 25.065):** nunca "más caro con tarjeta". Se dice "precio de lista" y "descuento en efectivo".

**Precios:** la ÚNICA fuente es `src/lib/precios.ts` (planes, setup, flag `SETUP_SIN_CARGO`). De ahí salen las tarjetas de Planes, la meta description, la imagen para compartir y el JSON-LD. Hoy: Básico USD 30/mes (1 sede, hasta 5 barberos), Profesional USD 60/mes (1 sede, sin tope), Multi-Sucursal USD 50/mes por sede **desde 2 sedes** (así nunca sale más barato que el Profesional); setup de lista 100/150/200, hoy sin cargo (sin fecha ni cupo: nunca escribir "por tiempo limitado"). Los tres traen el mismo sistema: se elige por barberos y sedes. Sin comisión por reserva. No escribir "sin cargo por barbero": el Básico tiene tope.

**The Bulldog:** es el caso real (3 sedes: Olivos, Palermo, Belgrano). Se cuenta como "nació en The Bulldog / lo usamos todos los días". Nada de testimonios ni cifras inventadas. **Las cifras de la página** (sección `Clientes`, medidas en su sistema el 29/12/2026): 1.650 clientes activos con teléfono distinto ("+1.600"), 2.103 reservas online desde el 15/06/2026 ("+2.000"), 9 barberos en 3 sedes, y las horas de 888 reservas online creadas del 01/11 al 28/12/2026 (254 entre las 20 y las 10 h = 28,6 %). El anuncio `?a=turnos` usa la misma medida que el gráfico, "más de 1 de cada 4 entre las 8 de la noche y las 10 de la mañana": no decir "con la barbería cerrada", que depende del horario de cada sede. No publicar cortes totales ni por mes. No comparar sedes entre sí. Si se vuelve a medir, cambiar número y fecha juntos (`Clientes.tsx`, `HorasReserva.tsx` y el `turnos` de `lib/angulos.ts`).

## Identidad visual — Brand Book CorteFlow v1.0

Fuente de verdad: Brand Book oficial v1.0. Todos los tokens viven como CSS custom properties en `src/app/globals.css` (`:root` + `@theme inline`, con utilities Tailwind generadas automáticamente: `bg-grafito`, `text-humo`, `border-borde`, etc.).

### Colores

```
--navaja:    #080808   fondo principal
--grafito:   #141009   superficies/tarjetas (cálido, reemplaza white/3, white/5 en cards)
--grafito-2: #1d1610   variante de grafito, gradientes de tarjetas
--borde:     rgba(255,244,232,0.09)   borde sutil (reemplaza white/8, white/10)
--borde-2:   rgba(255,244,232,0.16)   borde marcado (reemplaza white/15, white/20)
--filo:      #f7f3ee   texto principal — blanco CÁLIDO (reemplaza foreground #ffffff puro)
--humo:      #a79f97   texto secundario (reemplaza gray-400)
--humo-2:    #6f6862   texto terciario/apagado (reemplaza gray-500/600)
--ign-1:     #ef4444   inicio del gradiente (alias de --brand-red)
--ign-2:     #f97316   fin del gradiente (alias de --brand-orange)
--flama:     #f45c24   naranja plano SÓLIDO — íconos, bordes, highlights, botones (no es el gradiente)
--glow:      rgba(244,92,36,0.55)   resplandor cálido (.glow: solo en el botón del hero)
--ok:        #34d399   semántico, éxito/confirmado
```

**El papel (dic 2026, se suma al Brand Book).** Solo en tres secciones: `Planilla`, `FAQ` y `Contacto`; la página sigue siendo oscura. La sección lleva la clase `papel` (cambia el color del foco).

```
--papel:      #f8f7f3   fondo, el mismo de planilla-papel.webp
--raya:       #cbd6e2   líneas de la planilla
--raya-2:     #b9c6d4   líneas entre preguntas
--birome:     #22409a   palotes, letra a mano y foco del teclado
--tinta:      #57524b   texto secundario sobre papel (el principal va en --navaja)
--correccion: #c3262e   círculo del palote que falta y el "+" de las preguntas
```

- Sobre papel no va texto en `--flama` (3,1:1): el naranja queda en el botón.
- La letra a mano es un DIBUJO (`Mano.tsx`, trazos SVG), no una tipografía. Nunca para textos: solo los nombres, la fecha y la caja de la planilla, con el texto real al lado para lectores de pantalla.

⚠️ **Regla explícita del brand book: cero dorado.** Nunca usar tonos dorados/amarillentos en CorteFlow — eso es identidad de las barberías clientes (ej. The Bulldog usa dorado), nunca del SaaS mismo.

### Tipografía (`next/font/google`, variables en `layout.tsx`)

- **Sora** (700/800) — títulos y display. Aplicada globalmente a `h1`–`h6` vía selector en `globals.css` (no hace falta poner la clase a mano en cada heading).
- **DM Sans** (400/500/600/700) — cuerpo de texto. Font-family por default del `body`.
- **JetBrains Mono** (500) — datos, precios, labels en mayúscula con letter-spacing ancho. Reemplazó a Geist Mono (swap limpio, mismo rol).

Tokens expuestos en `@theme inline`: `--font-sans` (DM Sans), `--font-heading` (Sora), `--font-mono` (JetBrains Mono).

### Logo — "Hex Flow"

`src/components/Logo.tsx` — anillo hexagonal ABIERTO (hexágono sin el lado derecho, forma de "C"), trazado con `stroke` en gradiente `--ign-1`→`--ign-2` y un filtro de glow suave (`feGaussianBlur` + `feMerge`). Ya no es un hexágono relleno con una "C" en texto Arial encima.

`Logo.tsx` muestra `public/logo-mark-144.webp` (~5 KB, generado con sharp desde `logo-mark.png` de 322 KB, que queda como original). Se usa en el header, el contacto y el pie. Favicon: `src/app/icon.png` (64 px) y `apple-icon.png` (180 px). 

### Contraste (desvío consciente del Brand Book)
- `--humo-2` queda en `#6f6862` (Brand Book) pero NO se usa para texto de lectura (da 3,5:1 sobre grafito); las descripciones van en `--humo`.
- Los botones con gradiente usan `.btn-ign` (texto **navaja**, 5,3–7,1:1); el texto filo sobre el gradiente daba 2,5–3,4:1.
- JetBrains Mono se usa en precios, datos y etiquetas (`.eyebrow`).

- **Estilo:** Tech moderno con energía — NO premium/lujoso/dorado

## Tono de comunicación

Cercano y directo. Le habla al dueño de la barbería, no al programador.

  ✓ "Tus clientes reservan solos. Vos te enfocás en cortar."
  ✓ "Sin papel. Sin WhatsApp caótico. Sin excusas."
  ✗ "Solución integral de gestión para establecimientos capilares."

## Secciones de la landing (`src/components/Landing.tsx`)

`Landing` es la página entera; la usan la home (`src/app/page.tsx`) y las versiones por anuncio.

1. `Header` (celu: logo + "Planes"; compu: menú + botón) y `Hero` — título, un botón, el "desde USD…", la planilla de papel dibujada y, encima, la captura con la caja en verde (`?a=turnos` va sin el papel). La primera línea dice quién lo hizo; que es un sistema lo dice la bajada
2. `Planilla` (`#planilla`, papel) — planilla de ejemplo que se toca. La lógica y las frases están en `src/lib/planilla.ts`; barbería, precio y porcentajes INVENTADOS, y la página lo dice. **El recuadro negro es la pantalla y dice solo lo que el sistema sabe: cuánto falta (`avisoDe`). De quién era el corte lo explica la página, afuera, sobre el papel (`explicacionDe`).** Sin JavaScript se lee igual. El alto de los dos textos está reservado: si se cambia una frase, revisar a 320, 390 y 1024 que no empuje la página
3. `Features` (`#funcionalidades`) — `Recortes` (`#lo-que-ves-vos`: sueldo, ganancia y barbero) y 4 `<details>` cerrados, "La caja y los sueldos" primero. Con `?a=turnos` cambia el título de esa lista
4. `Clientes` (`#asi-se-ve`) — The Bulldog: tres cifras, los 3 VIDEOS de la reserva (`#reserva`, a donde va "Turnos" del menú) y `HorasReserva`, a qué hora entran las reservas
5. `Planes` · 6. `Pasos` · 7. `FAQ` (papel; misma lista que el JSON-LD: `src/lib/faq.ts`) · 8. `Contacto` (papel) + `Footer`
9. `BarraDemo` — barra fija del celu y la tablet: aparece solo cuando ningún `[data-cta]` está en pantalla, y se corre mientras usan la planilla (`[data-planilla]`). **Todo botón grande de WhatsApp nuevo va dentro de un contenedor con `data-cta`.**

Con `?a=turnos`, `Clientes` va antes que `Planilla`: el que viene por los turnos ve primero la reserva.

"El problema" se sacó a propósito (dic 2026): el dolor ya lo pone el anuncio y alejaba el producto y los precios.

**Topes a 390 px:** página ≤ 9.300 px, Planes antes de y 4.700, botón del hero en un renglón y terminado antes de y 470. Todo encabezado de sección usa `TituloSeccion`; ancho único `max-w-6xl`; texto de lectura ≥ 15 px; táctiles ≥ 44 px.

**Un título por anuncio (`/?a=caja|sueldos|turnos`):** textos en `src/lib/angulos.ts`. `next.config.ts` manda cada valor a `/v/[angulo]`, que es estática: no parpadea y conserva los `utm_*`. Cualquier otro valor muestra la home. No se indexa y su canónica es `/`. Nunca linkear a `/v/…`.

**Videos:** grabados con Playwright en `thebulldogbarbershop.com/reservar` en noviembre de 2026 (390×844, dpr 2, capturas de pantalla en bucle; `recordVideo` graba a 1x). NUNCA confirmar una reserva al grabar (bloquear `crear-turno` con `page.route`). `VideoCelular.tsx` no baja nada hasta que el video entra en pantalla, elige MP4 (H.264) o WebM según el navegador, se pausa al salir y con "reducir movimiento" queda la foto de abajo. Tiene botón de pausar/reproducir, sobre el "Salir" de la grabación. Las listas que se deslizan son `Carrusel`: reciben el foco de Tab solo si hay algo para deslizar.

**Capturas del dueño (`public/capturas/`):** el sistema real (`barbershop-ms`) corriendo en local contra una base falsa: barbería, barberos y montos INVENTADOS, acento naranja, nada dorado, y ninguna dice "recargo" (es "precio de lista"). Nunca capturar la base de un cliente. **Todas las pantallas del dueño son de una sola barbería inventada:** viernes 27/11/2026, 21 cortes a $15.800, 4 barberos al 50 %, limpieza $8.000, adelanto de Nico $20.000, caja $177.400; Nico hizo 7 cortes ($110.600), le tocan $55.300 y cobra $35.300. Si cambia una cuenta, cambian todas: `planilla-coincide-celu.webp` (hero, 780×1688), `planilla-papel.webp` (la planilla dibujada), `recorte-sueldo` (sueldo de Nico), `recorte-efectivo` y `recorte-mp` (panel del mes) y `recorte-barbero` (Nico con 6 de sus 7 cortes hechos). Los recortes son pedazos sin retocar de pantallas de 390 px a dpr 2. Al reemplazar la foto del hero, cambiarle el nombre: el optimizador de imágenes guarda la vieja por nombre. La planilla que se toca (`Planilla`) es otra barbería, a $20.000 el corte. Las `dueno-*.webp` son de antes, tienen otras cuentas y no se usan. Al celu nunca se le muestra una captura de compu achicada. `cliente-reserva-celu.webp` es la foto del hero de `?a=turnos` (sábado 28, corte a $20.000, como la planilla que se toca). `public/screenshots/bulldog-web.jpg` (28/12/2026) sí es la web pública de The Bulldog.

**Medición (gratis, sin cuentas ni cookies):**
- Todo botón de WhatsApp es un `LinkWhatsApp` (`mensaje` + `origen`): cada uno lleva un texto distinto. Con `?a=` se suma "(vengo por lo de…)" y, si el link trae `utm_content` (o `utm_campaign`), "(ref: r2-sueldos)" (`src/lib/campania.ts`: a-z 0-9 - _, 40 como máximo, en memoria). Así se sabe en el chat de qué publicación vino.
- Links para publicar: `corteflow.com/?a=sueldos&utm_source=instagram&utm_medium=organic&utm_campaign=reels-ene27&utm_content=r2-sueldos`. El `utm_content` es el nombre corto de la pieza.
- Vercel Analytics (`Medicion.tsx`, `LinkMedido.tsx`): hay que prenderlo en Vercel. En el plan Hobby cuenta visitas pero NO los eventos de los botones. De la dirección solo salen `a` y `utm_*`.
- Píxel de Meta o Google Analytics: no hay. Antes de sumar uno se cambia `/privacidad`.
- El número va con el 9 (`5491167330060`) en los links wa.me; el que se lee queda sin el 9.

**Privacidad:** `/privacidad` (`src/app/privacidad/page.tsx`), linkeada en el pie y en el sitemap.

**SEO:** `src/lib/seo.ts` (title, description, JSON-LD Organization + WebSite + SoftwareApplication con las ofertas + FAQPage; sin aggregateRating/review). OG y Twitter: `opengraph-image.tsx` / `twitter-image.tsx` (estáticas, en el build). `sitemap.ts` y `robots.ts` con `https://corteflow.com`.

## Contacto del desarrollador

- WhatsApp: +54 11 6733-0060
- Instagram: @corteflow.ar

## Generador de carruseles de Instagram (`marketing/instagram-carousel/`)

Tool interno (no forma parte de la app Next.js, no se despliega) para armar posts de
carrusel para `@corteflow.ar` — HTML autocontenido (fuentes Sora/DM Sans/JetBrains Mono
y el logo "Hex Flow"/Geometric C embebidos como `data:` URIs) que se exporta a PNGs de
1080×1350 px vía Puppeteer + Chrome headless. Respeta el Brand Book v1.0 de arriba
(mismos colores, tipografías y logo que la web — nunca dorado, fondo siempre `--navaja`).

Ver `marketing/instagram-carousel/README.md` para el flujo completo (duplicar
`template.html` → editar contenido → `node build.js` → `node export.js`). Las imágenes
finales de cada post se guardan fuera del repo, en
`Desktop\CorteFlow — Comercial\Instagram - Carrusel presentacion\post N\`.
