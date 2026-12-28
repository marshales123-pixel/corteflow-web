/**
 * Los títulos que cambian según el anuncio: corteflow.com/?a=caja|sueldos|turnos.
 *
 * No se cambia nada en el navegador (parpadearía): next.config.ts manda cada `?a=`
 * a una página estática (`/v/[angulo]`) igual a la home pero con estos textos.
 * Sin `?a=`, o con otro valor, va `HERO_COMUN`.
 *
 * Límites para que en un celu de 390 px se vean el botón y la captura sin mover la
 * página: bajada de hasta 190 letras y botón de hasta 30.
 */
export type TextosHero = {
  h1: readonly [string, string];
  /**
   * Renglones de cada línea del título en el celu. Se reserva ese alto para que el
   * texto no salte cuando termina de cargar la tipografía.
   */
  renglones: readonly [1 | 2, 1 | 2];
  bajada: string;
  cta: string;
  whatsapp: string;
  /** Link de al lado del botón (desde tablet). */
  ver: { texto: string; ancla: string };
  /** Foto del hero (780×1688, datos inventados). Sin esto va la planilla. */
  foto?: { src: string; alt: string };
};

export const HERO_COMUN: TextosHero = {
  h1: ["Tu caja, igual a tu planilla.", "Los turnos, online y con tu marca."],
  renglones: [2, 2],
  bajada:
    "Pasás la planilla del día en una pantalla y, si la plata no da con el papel, te avisa antes de guardar. Los sueldos se calculan solos y tus clientes reservan desde tu web.",
  cta: "Quiero verlo con mi barbería",
  whatsapp: "Hola Gonzalo, vi la web de CorteFlow y quiero verlo con mi barbería",
  ver: { texto: "Ver lo que ve el dueño", ancla: "#lo-que-ves-vos" },
};

export type Angulo = "caja" | "sueldos" | "turnos";

/** `sufijo` se suma al mensaje de TODOS los otros botones: así se sabe de qué anuncio vino. */
export const ANGULOS: Record<Angulo, TextosHero & { sufijo: string }> = {
  caja: {
    h1: ["Tu caja, igual a tu planilla.", "Y si no da, te avisa."],
    renglones: [2, 1],
    bajada:
      "Pasás el día entero en una pantalla: cortes por barbero y medio de pago, pagos, propinas y gastos. Si la plata no da con el papel, lo ves antes de guardar.",
    cta: "Quiero ver cómo cierra la caja",
    whatsapp: "Hola Gonzalo, vengo por lo de la caja y quiero ver CorteFlow con mi barbería",
    sufijo: " (vengo por lo de la caja)",
    ver: { texto: "Ver la planilla cargada", ancla: "#lo-que-ves-vos" },
  },
  sueldos: {
    h1: ["Fin de quincena,", "sin calculadora."],
    renglones: [1, 1],
    bajada:
      "Los sueldos de tus barberos se calculan solos: comisión por corte y por producto, plus del encargado, feriados y adelantos descontados. Cada barbero ve en su celu cuánto lleva ganado hoy.",
    cta: "Quiero verlo con mis barberos",
    whatsapp: "Hola Gonzalo, vengo por lo de los sueldos y quiero ver CorteFlow con mis barberos",
    sufijo: " (vengo por lo de los sueldos)",
    ver: { texto: "Ver lo que ve cada uno", ancla: "#lo-que-ves-vos" },
  },
  turnos: {
    h1: ["Tus clientes reservan solos.", "Aunque esté cerrado."],
    renglones: [2, 1],
    bajada:
      "Tu web con tu marca y tus precios: el cliente saca turno en 4 pasos, a cualquier hora. En The Bulldog, más de 1 de cada 4 reservas online entra con la barbería cerrada.",
    cta: "Quiero mi web con turnos",
    whatsapp: "Hola Gonzalo, vengo por lo de los turnos online y quiero ver CorteFlow con mi barbería",
    sufijo: " (vengo por lo de los turnos)",
    ver: { texto: "Ver la reserva en video", ancla: "#asi-se-ve" },
    foto: {
      src: "/capturas/cliente-reserva-celu.webp",
      alt: "Reserva online con datos de prueba: el cliente revisa sede, día, hora, barbero y precio antes de confirmar.",
    },
  },
};

export const ANGULOS_IDS = Object.keys(ANGULOS) as Angulo[];
