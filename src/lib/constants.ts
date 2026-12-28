export const SITE_URL = "https://corteflow.com";

/** Para los links wa.me: los celulares argentinos llevan un 9 después del 54. */
export const WHATSAPP_NUMERO = "5491167330060";
export const WHATSAPP_VISIBLE = "+54 11 6733-0060";

/** Link de WhatsApp a Gonzalo con un mensaje armado. Los botones usan `LinkWhatsApp`, que además suma de qué campaña vino. */
export function whatsappUrl(texto: string): string {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
}

export const INSTAGRAM_URL = "https://instagram.com/corteflow.ar";

/** The Bulldog: la barbería donde nació y se usa CorteFlow todos los días. */
export const BULLDOG_URL = "https://thebulldogbarbershop.com";
