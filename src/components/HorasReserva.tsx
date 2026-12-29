/**
 * A qué hora entra cada reserva online de The Bulldog. El día arranca a las 10 para que la noche
 * quede toda junta. Medido el 29/12/2026: 888 reservas online de las 3 sedes, creadas del 01/11 al
 * 28/12/2026. Entre las 20 y las 10 h: 254 (28,6 %). Si se vuelve a medir, cambiar todo junto.
 */
const POR_HORA = [14, 10, 4, 2, 3, 3, 6, 17, 30, 44, 56, 79, 69, 80, 58, 64, 59, 58, 68, 43, 28, 39, 31, 23];
const ABRE = 10;
const CIERRA = 20;
const HORAS = Array.from({ length: 24 }, (_, i) => (i + ABRE) % 24);
const MAX = Math.max(...POR_HORA);
const deNoche = (h: number) => h >= CIERRA || h < ABRE;
const ROTULOS = [10, 15, 20, 1, 6];

export default function HorasReserva() {
  return (
    <figure>
      <figcaption>
        <p className="font-heading text-2xl sm:text-3xl font-extrabold text-filo leading-tight text-balance">
          A las 11 de la noche también te reservan
        </p>
        <p className="mt-2 text-[15px] text-humo leading-snug">
          Más de 1 de cada 4 reservas online se saca entre las 8 de la noche y las 10 de la mañana.
        </p>
      </figcaption>
      <div className="mt-5 flex text-[15px] text-humo" aria-hidden="true">
        <span className="flex-10 flex items-center gap-2"><i className="w-3 h-3 rounded-[3px] bg-humo-2" />De 10 a 20</span>
        <span className="flex-14 flex items-center gap-2 pl-px"><i className="w-3 h-3 rounded-[3px] bg-flama" />De 20 a 10</span>
      </div>
      <ol className="horas mt-3 h-28 sm:h-44 lg:h-[300px] flex items-stretch border-b border-borde-2">
        {HORAS.map((h) => (
          <li key={h} className="group relative flex-1 flex items-end px-px">
            <span className="sr-only">{`A las ${h}: ${POR_HORA[h]} reservas`}</span>
            <span
              aria-hidden="true"
              className={`w-full rounded-t-[4px] group-hover:brightness-125 ${deNoche(h) ? "hora-noche bg-flama" : "bg-humo-2"}`}
              style={{ height: `${(POR_HORA[h] / MAX) * 100}%` }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block z-10 whitespace-nowrap rounded-md border border-borde-2 bg-grafito-2 px-2 py-1 text-sm text-humo"
            >
              <b className="font-mono font-medium text-filo">{POR_HORA[h]}</b> a las {h}
            </span>
          </li>
        ))}
      </ol>
      <div className="flex mt-1.5 font-mono text-[13px] text-humo" aria-hidden="true">
        {HORAS.map((h) => (
          <span key={h} className="flex-1 w-0 whitespace-nowrap">{ROTULOS.includes(h) ? `${h} h` : ""}</span>
        ))}
      </div>
    </figure>
  );
}
