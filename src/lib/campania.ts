/**
 * De qué publicación o anuncio vino la visita: se lee de los `utm_*` del link y se
 * suma al mensaje de WhatsApp como "(ref: r2-sueldos)". No se guarda nada (ni
 * cookies ni localStorage): vive en memoria mientras la pestaña está abierta.
 */
export type Campania = { fuente: string; medio: string; campania: string; contenido: string };

const LARGO_MAX = 40;

/** Deja solo a-z, 0-9, "-" y "_". Un "{{ad.name}}" que Meta no reemplazó no dice nada: vacío. */
export function sanearUtm(valor: string | null): string {
  if (!valor || valor.includes("{{")) return "";
  return valor
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/-{2,}/g, "-")
    .slice(0, LARGO_MAX)
    .replace(/^[-_]+|[-_]+$/g, "");
}

export function campaniaDeBusqueda(busqueda: string): Campania {
  const p = new URLSearchParams(busqueda);
  return {
    fuente: sanearUtm(p.get("utm_source")),
    medio: sanearUtm(p.get("utm_medium")),
    campania: sanearUtm(p.get("utm_campaign")),
    contenido: sanearUtm(p.get("utm_content")),
  };
}

/** Lo que va al mensaje: la pieza (utm_content) o, si no viene, la campaña. */
export function refDeCampania(c: Campania): string {
  return c.contenido || c.campania;
}

export function conRef(mensaje: string, ref: string): string {
  return ref ? `${mensaje} (ref: ${ref})` : mensaje;
}

let actual: Campania | null = null;

/**
 * Solo en el navegador. Se queda con la primera lectura que trajo datos, así no se
 * pierde al pasar a /privacidad y volver.
 */
export function leerCampania(): Campania {
  if (!actual || !refDeCampania(actual)) actual = campaniaDeBusqueda(window.location.search);
  return actual;
}
