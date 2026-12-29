/**
 * La planilla de ejemplo que se toca (Planilla.tsx). Barbería, barberos y montos INVENTADOS.
 *
 * Al pasar el papel se escapó un corte de Tomi en efectivo: el papel dice $240.000 y el
 * sistema, $220.000. El aviso compara SOLO el efectivo, igual que el sistema: un QR no lo mueve.
 */
export type Medio = "efectivo" | "qr";

export const BARBEROS = [
  { id: "fede", nombre: "Fede", porcentaje: 50, efectivo: 3, qr: 1 },
  { id: "lucho", nombre: "Lucho", porcentaje: 50, efectivo: 2, qr: 3 },
  { id: "nico", nombre: "Nico", porcentaje: 50, efectivo: 4, qr: 3 },
  { id: "tomi", nombre: "Tomi", porcentaje: 50, efectivo: 2, qr: 2 },
] as const;

const TOMI = BARBEROS.findIndex((b) => b.id === "tomi");
const PRECIO = 20_000;
export const CAJA_PAPEL = 240_000;
/** Palotes que entran en una casilla sin que la planilla cambie de tamaño. */
const TOPE = 10;

type Toque = { barbero: number; medio: Medio };
export type Estado = {
  /** Los palotes que sumó el visitante, en orden: "Deshacer" saca el último. */
  toques: readonly Toque[];
  accion: "inicio" | "sumar" | "llena" | "deshacer";
  /** Sube en cada toque: el lector de pantalla relee el aviso aunque diga lo mismo. */
  vez: number;
};
export type Accion = ({ tipo: "sumar" } & Toque) | { tipo: "deshacer" };

export const INICIAL: Estado = { toques: [], accion: "inicio", vez: 0 };

export function reducir(estado: Estado, accion: Accion): Estado {
  const { toques } = estado;
  const vez = estado.vez + 1;
  if (accion.tipo === "deshacer") {
    return toques.length > 1 ? { toques: toques.slice(0, -1), accion: "deshacer", vez } : { ...INICIAL, vez };
  }
  const { barbero, medio } = accion;
  if (cortesDe(estado, barbero, medio) >= TOPE) return { toques, accion: "llena", vez };
  return { toques: [...toques, { barbero, medio }], accion: "sumar", vez };
}

/** "$20.000". A mano y no con toLocaleString: el servidor y el navegador tienen que escribir lo mismo. */
export function pesos(monto: number): string {
  return `$${String(monto).replace(/\B(?=(\d{3})+$)/g, ".")}`;
}

export function cortesDe({ toques }: Estado, barbero: number, medio: Medio): number {
  return BARBEROS[barbero][medio] + toques.filter((t) => t.barbero === barbero && t.medio === medio).length;
}

const porCorte = (barbero: number) => (PRECIO * BARBEROS[barbero].porcentaje) / 100;

export function ganaDe(estado: Estado, barbero: number): number {
  return (cortesDe(estado, barbero, "efectivo") + cortesDe(estado, barbero, "qr")) * porCorte(barbero);
}

export function cajaDelSistema(estado: Estado): number {
  return BARBEROS.reduce((caja, _, i) => caja + cortesDe(estado, i, "efectivo") * PRECIO, 0);
}

/** El palote que se acaba de sumar y cuánto le sube al barbero. */
export function sumado({ toques, accion }: Estado): (Toque & { monto: number }) | null {
  const ultimo = toques.at(-1);
  return accion === "sumar" && ultimo ? { ...ultimo, monto: porCorte(ultimo.barbero) } : null;
}

const tomiSinSuCorte = (estado: Estado) => cortesDe(estado, TOMI, "efectivo") === BARBEROS[TOMI].efectivo;

/** El círculo rojo en la casilla de Tomi. */
export function faltaElDeTomi(estado: Estado): boolean {
  return tomiSinSuCorte(estado) && cajaDelSistema(estado) < CAJA_PAPEL;
}

/**
 * Lo que dice la PANTALLA: solo cuánto falta. El sistema no sabe de quién es el corte
 * (dice "falta cargar algo"), así que acá nunca va el nombre de un barbero.
 */
export function avisoDe(estado: Estado): { coincide: boolean; titulo: string; detalle: string } {
  const falta = CAJA_PAPEL - cajaDelSistema(estado);
  if (falta === 0) return { coincide: true, titulo: "Coincide con el papel", detalle: "" };
  const titulo = falta > 0 ? `El papel tiene ${pesos(falta)} más` : `Al papel le faltan ${pesos(-falta)}`;
  return { coincide: false, titulo, detalle: "Falta cargar algo." };
}

/** Lo que explica la PÁGINA, afuera de la pantalla: de quién era el corte. */
export function explicacionDe(estado: Estado): string {
  if (estado.accion === "llena") return `En este ejemplo entran hasta ${TOPE} por casilla.`;
  if (estado.accion === "deshacer") return "Borraste el último palote.";

  const nuevo = sumado(estado);
  if (!nuevo) return "El círculo rojo lo pusimos nosotros: ahí va el corte que falta.";

  const { nombre } = BARBEROS[nuevo.barbero];
  const monto = pesos(nuevo.monto);
  if (nuevo.medio === "qr") return `Un QR no toca el cajón: la caja sigue igual y ${nombre} suma ${monto}.`;
  if (cajaDelSistema(estado) === CAJA_PAPEL) {
    return tomiSinSuCorte(estado)
      ? `La caja da, pero era de Tomi: a ${nombre} le pagás ${monto} de más.`
      : `Era el de Tomi. Con su corte, hoy gana ${pesos(ganaDe(estado, TOMI))}.`;
  }
  // Primero se lo cargó a otro y después a Tomi: el de más es el primero.
  if (nuevo.barbero === TOMI && cortesDe(estado, TOMI, "efectivo") === BARBEROS[TOMI].efectivo + 1) {
    return "Este sí era de Tomi. El que sobra está en otro renglón.";
  }
  return `Hay un palote de más: ${nombre} suma ${monto} y esa plata no está.`;
}
