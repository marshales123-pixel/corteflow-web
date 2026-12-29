"use client";

import { useReducer, useRef } from "react";
import LinkWhatsApp from "@/components/LinkWhatsApp";
import Mano from "@/components/Mano";
import Palotes from "@/components/Palotes";
import TituloSeccion from "@/components/TituloSeccion";
import { WhatsAppIcon } from "@/components/iconos";
import {
  avisoDe,
  BARBEROS,
  CAJA_PAPEL,
  cajaDelSistema,
  cortesDe,
  explicacionDe,
  faltaElDeTomi,
  ganaDe,
  INICIAL,
  pesos,
  reducir,
  sumado,
  type Medio,
} from "@/lib/planilla";

const MEDIOS: { id: Medio; nombre: string; semilla: number }[] = [
  { id: "efectivo", nombre: "efectivo", semilla: 0 },
  { id: "qr", nombre: "QR", semilla: 2 },
];

// La hoja de papel tapa las tres primeras columnas; la cuarta es la pantalla.
const ROTULO = "text-[13px] lg:text-[15px] font-normal text-left";
const PANTALLA = "pl-4 max-[379px]:pl-2.5 sm:pl-6 lg:pl-[26px]";
const MONTO = "block font-mono font-medium text-base max-[379px]:text-[15px] lg:text-[21px] leading-tight tracking-[-0.02em] text-filo";

/** La planilla de ejemplo que se toca. Todo lo que calcula está en lib/planilla.ts. */
export default function Planilla({ sufijo }: { sufijo: string }) {
  const [estado, hacer] = useReducer(reducir, INICIAL);
  const hoja = useRef<HTMLTableElement>(null);
  const aviso = avisoDe(estado);
  const nuevo = sumado(estado);
  const falta = faltaElDeTomi(estado);

  function deshacer() {
    const [primero, ...resto] = estado.toques;
    hacer({ tipo: "deshacer" });
    // El botón se esconde al borrar el último: sin esto, el foco del teclado se pierde.
    if (primero && !resto.length) {
      hoja.current
        ?.querySelector<HTMLButtonElement>(`[data-celda="${primero.barbero}-${primero.medio}"]`)
        ?.focus({ preventScroll: true });
    }
  }

  return (
    <section id="planilla" className="papel bg-papel text-navaja px-4 pt-11 pb-12 sm:px-6 sm:py-20 lg:py-24">
      <noscript>
        <style>{".solo-js{display:none!important}"}</style>
      </noscript>
      <div
        className="mx-auto max-w-6xl lg:grid lg:grid-cols-[minmax(0,1fr)_560px] xl:grid-cols-[minmax(0,1fr)_620px] lg:grid-rows-[auto_1fr] lg:gap-x-12 xl:gap-x-[72px]"
      >
        <TituloSeccion
          papel
          margen="mb-[22px] sm:mb-7"
          titulo="Un palote de menos y la caja no da"
          bajada={
            <>
              Al pasar la planilla se te escapó un corte de Tomi, en efectivo.{" "}
              <span className="solo-js">
                <strong className="font-semibold text-navaja">Tocá su casilla</strong> y mirá qué pasa con la caja y con
                lo que gana él.
              </span>
              <noscript>Por eso al sistema le faltan $20.000 y a Tomi, $10.000.</noscript>
            </>
          }
        />

        <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2 self-start">
          {/* data-planilla: al tocarla, la barra fija del celu se corre para no taparla. */}
          <div data-planilla className="rounded-[22px] bg-navaja pb-1 shadow-[0_22px_44px_-22px_rgb(8_8_8/0.55)] [--gana:106px] max-[379px]:[--gana:92px] sm:[--gana:150px] lg:[--gana:176px]">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -left-1.5 -top-2 bottom-0 right-(--gana) rounded-[3px] bg-white shadow-[0_1px_0_var(--raya),10px_6px_22px_-8px_rgb(0_0_0/0.7)]"
              />
              <table ref={hoja} className="relative w-full table-fixed border-separate border-spacing-0 text-left">
                <caption className="sr-only">
                  Planilla de ejemplo del sábado 28: cortes de cada barbero en efectivo y con QR, y cuánto gana cada uno
                </caption>
                <colgroup>
                  <col className="w-16 max-[379px]:w-[58px] sm:w-[110px] lg:w-28" />
                  <col />
                  <col className="w-[78px] max-[379px]:w-16 sm:w-[26%] lg:w-[138px]" />
                  <col className="w-(--gana)" />
                </colgroup>
                <thead>
                  <tr className="h-[38px] lg:h-12 text-tinta">
                    <td className="pl-1.5 lg:pl-[18px]">
                      <span className="sr-only">Sábado 28</span>
                      <Mano que="fecha" className="h-[21px] max-[379px]:h-[18px] lg:h-[27px]" />
                    </td>
                    <th scope="col" className={`${ROTULO} border-l border-raya pl-[9px]`}>Efectivo</th>
                    <th scope="col" className={`${ROTULO} border-l border-raya pl-[9px]`}>QR</th>
                    <th scope="col" className={`${ROTULO} ${PANTALLA} text-humo`}>Gana hoy</th>
                  </tr>
                </thead>
                <tbody>
                  {BARBEROS.map((b, i) => {
                    const suma = nuevo?.barbero === i ? nuevo : null;
                    return (
                      <tr key={b.id}>
                        <th scope="row" className="h-[52px] lg:h-[68px] border-t border-raya pl-1.5 lg:pl-[18px] font-normal">
                          <span className="sr-only">{b.nombre}</span>
                          <Mano que={b.id} className="h-[25px] lg:h-[31px]" />
                        </th>
                        {MEDIOS.map((m) => {
                          const cortes = cortesDe(estado, i, m.id);
                          return (
                            <td key={m.id} className="border-t border-l border-raya p-0">
                              <button
                                type="button"
                                data-celda={`${i}-${m.id}`}
                                onClick={() => hacer({ tipo: "sumar", barbero: i, medio: m.id })}
                                aria-label={`${b.nombre}, ${m.nombre}: ${cortes} ${cortes === 1 ? "corte" : "cortes"}. Sumar uno.`}
                                className="flex h-[51px] lg:h-[67px] w-full cursor-pointer touch-manipulation items-center pl-[5px] pr-1.5 max-[379px]:pl-[3px] max-[379px]:pr-1 lg:pl-2.5 lg:pr-3.5 [-webkit-tap-highlight-color:transparent] hover:bg-[#eaf0f8] active:bg-[#dbe5f3] focus-visible:rounded-[4px]! focus-visible:-outline-offset-3!"
                              >
                                <span className="min-w-0 flex-1">
                                  <Palotes
                                    cantidad={cortes}
                                    semilla={i + m.semilla}
                                    circulo={falta && b.id === "tomi" && m.id === "efectivo" ? "falta" : undefined}
                                    nuevo={suma?.medio === m.id}
                                    className="h-7 lg:h-9"
                                  />
                                </span>
                                <span className="solo-js shrink-0" aria-hidden="true">
                                  <svg viewBox="0 0 11 11" className="block size-[11px] stroke-[#6f86bd] stroke-[1.5]">
                                    <path d="M5.5 0v11M0 5.5h11" />
                                  </svg>
                                </span>
                              </button>
                            </td>
                          );
                        })}
                        {/* La key cambia con el toque para que el destello arranque de nuevo. */}
                        <td
                          key={suma ? `suma-${estado.vez}` : "quieto"}
                          className={`${PANTALLA} border-t border-borde ${suma ? "animate-prendio" : ""}`}
                        >
                          <span className={MONTO}>{pesos(ganaDe(estado, i))}</span>
                          <span className={`block text-[13px] lg:text-[15px] leading-[1.3] ${suma ? "text-ok" : "text-humo"}`}>
                            {suma ? `+${pesos(suma.monto)}` : `al ${b.porcentaje} %`}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={3} className="border-t-2 border-birome pt-2 pb-1.5 pl-1.5 lg:py-3 lg:pl-[18px]">
                      <span className="block text-[13px] lg:text-[15px] leading-[1.2] text-tinta">Caja total del papel</span>
                      <span className="sr-only">{pesos(CAJA_PAPEL)}</span>
                      <Mano que="caja" className="mt-0.5 h-[34px] lg:h-11" />
                    </td>
                    <td className={`${PANTALLA} border-t border-borde-2`}>
                      <span className="block text-[13px] max-[379px]:text-xs lg:text-[15px] leading-[1.3] text-humo">El sistema calcula</span>
                      <span className={MONTO}>{pesos(cajaDelSistema(estado))}</span>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Lo que dice el sistema: cuánto falta y nada más. Alto reservado: ningún aviso mueve lo de abajo. */}
            <div className="flex min-h-[70px] max-[390px]:min-h-[91px] lg:min-h-[88px] items-start gap-2.5 pt-3.5 pr-2 pb-2.5 pl-4 lg:pt-5 lg:pr-3.5 lg:pb-4 lg:pl-6">
              <p role="status" className="flex-1 text-[15px] lg:text-base leading-[1.4] text-humo">
                <span
                  key={`titulo-${estado.vez}`}
                  className={`flex items-center gap-2 text-base lg:text-[19px] font-semibold leading-[1.3] ${aviso.coincide ? "text-ok" : "text-ign-1"}`}
                >
                  <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden="true">
                    {aviso.coincide ? (
                      <path d="M2 8.6l4.3 4.2L14 4.6" fill="none" stroke="currentColor" strokeWidth="2.6" />
                    ) : (
                      <path d="M8 .8l8 14.6H0z" fill="currentColor" />
                    )}
                  </svg>
                  {aviso.titulo}
                </span>{" "}
                <span key={`detalle-${estado.vez}`} className="mt-[3px] block">
                  {aviso.detalle}
                </span>
              </p>
              <button
                type="button"
                disabled={!estado.toques.length}
                onClick={deshacer}
                className="solo-js -mt-2 min-h-11 shrink-0 cursor-pointer px-2.5 text-[15px] text-filo underline decoration-humo-2 underline-offset-4 touch-manipulation disabled:invisible focus-visible:outline-flama!"
              >
                Deshacer
              </button>
            </div>
          </div>

          {/* Lo que explica la página: de quién era. Afuera de la pantalla, porque el sistema no lo sabe. */}
          <p role="status" className="mt-4 min-h-[44px] sm:min-h-[22px] text-base font-semibold leading-snug text-navaja">
            <span key={estado.vez}>{explicacionDe(estado)}</span>
          </p>
          <p className="mt-1 text-[15px] leading-[1.45] text-tinta">
            El sistema te dice cuánto falta. De quién es lo ves comparando con el papel.
          </p>
        </div>

        <div className="mt-5 lg:mt-0">
          <div data-cta>
            <LinkWhatsApp
              mensaje={`Hola Gonzalo, vi la planilla de ejemplo de la web y quiero ver CorteFlow con mi barbería${sufijo}`}
              origen="planilla"
              className="flex sm:inline-flex h-14 items-center justify-center gap-2 rounded-xl btn-ign px-7 text-[17px] max-[379px]:px-3.5 max-[379px]:text-base font-bold whitespace-nowrap"
            >
              <WhatsAppIcon size={20} />
              Quiero verlo con mi barbería
            </LinkWhatsApp>
          </div>
          <p className="mt-3 max-w-[26em] text-[15px] leading-[1.45] text-tinta">
            Barbería inventada, cada corte a $20.000. Las pantallas reales están acá abajo.
          </p>
        </div>
      </div>
    </section>
  );
}
