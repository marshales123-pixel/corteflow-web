"use client";

import { track } from "@vercel/analytics";
import type { ComponentProps } from "react";
import { leerCampania } from "@/lib/campania";

type Props = ComponentProps<"a"> & {
  /** Nombre del evento en Vercel Analytics (ej. "click_whatsapp"). */
  evento: string;
  /** De qué botón vino (hero, plan_profesional, contacto_cta…). */
  origen: string;
};

/**
 * Link externo que, además de abrir, cuenta el clic en Vercel Web Analytics con el
 * botón y la campaña. Los de WhatsApp van con `LinkWhatsApp`, que arma el mensaje.
 */
export default function LinkMedido({ evento, origen, onClick, ...props }: Props) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      {...props}
      onClick={(e) => {
        try {
          track(evento, { origen, ...leerCampania() });
        } catch {
          // La medición nunca frena el clic.
        }
        onClick?.(e);
      }}
    />
  );
}
