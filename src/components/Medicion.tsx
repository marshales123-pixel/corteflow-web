"use client";

import { Analytics } from "@vercel/analytics/next";

/** De la dirección solo salen el tema y los utm_*: nada como el `fbclid` que agrega Meta a cada persona. */
function limpiar(url: string): string {
  const u = new URL(url);
  for (const clave of [...u.searchParams.keys()]) {
    if (clave !== "a" && !clave.startsWith("utm_")) u.searchParams.delete(clave);
  }
  return u.toString();
}

/** Vercel Web Analytics, sin cookies. Hay que activarlo en Vercel → Analytics. */
export default function Medicion() {
  return <Analytics beforeSend={(evento) => ({ ...evento, url: limpiar(evento.url) })} />;
}
