"use client";

import { useSyncExternalStore, type ComponentProps } from "react";
import LinkMedido from "@/components/LinkMedido";
import { conRef, leerCampania, refDeCampania } from "@/lib/campania";
import { whatsappUrl } from "@/lib/constants";

type Props = Omit<ComponentProps<typeof LinkMedido>, "href" | "evento"> & {
  /** El mensaje que ya viene escrito en el chat (distinto por botón). */
  mensaje: string;
};

const sinCambios = () => () => {};
const refActual = () => refDeCampania(leerCampania());
const refEnServidor = () => "";

/**
 * Botón de WhatsApp a Gonzalo. El HTML estático sale con el mensaje solo (anda sin
 * JavaScript) y, al hidratar, se le suma "(ref: …)" si el link traía utm_content o
 * utm_campaign.
 */
export default function LinkWhatsApp({ mensaje, ...props }: Props) {
  const ref = useSyncExternalStore(sinCambios, refActual, refEnServidor);
  return <LinkMedido {...props} evento="click_whatsapp" href={whatsappUrl(conRef(mensaje, ref))} />;
}
