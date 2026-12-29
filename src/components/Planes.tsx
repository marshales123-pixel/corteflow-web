import TituloSeccion from "@/components/TituloSeccion";
import { mensualMinimo, PLANES, SETUP_SIN_CARGO, usd, type PlanId } from "@/lib/precios";
import LinkWhatsApp from "@/components/LinkWhatsApp";

const contenido: Record<PlanId, { desc: string; features: string[] }> = {
  basico: {
    desc: `Una sede de hasta ${PLANES.basico.barberosMaximos} barberos. Trae todo: caja, sueldos, web y turnos.`,
    features: [
      "Pasás la planilla y te avisa si el efectivo no da",
      "Sueldos, comisiones, adelantos y préstamos",
      "Precio de lista y descuento en efectivo, también por día",
      "La ganancia separada en efectivo y Mercado Pago",
      "Tu web con tu marca y turnos online",
      "Cierre del día, contando el efectivo",
      "La planilla del día, lista para imprimir",
      "Agenda por barbero",
      "\"Mis turnos\": el cliente cancela o cambia solo",
      "Productos con stock, en el local y en tu web",
      "Cuánto facturó cada monotributo",
      "Tus barberos, desde el celu",
      "Tarjeta del cliente con sellos o puntos",
      "\"Les toca volver\", reseñas y estadísticas",
    ],
  },
  profesional: {
    desc: `Una sede con ${(PLANES.basico.barberosMaximos ?? 0) + 1} barberos o más.`,
    features: ["Todo el plan Básico, sin tope de barberos", "Tu dirección web incluida (tubarberia.com.ar)"],
  },
  multi: {
    desc: `De ${PLANES.multi.sedesMinimas} sedes en adelante, o franquicias. Con ${PLANES.multi.sedesMinimas} son ${usd(mensualMinimo(PLANES.multi))} por mes.`,
    features: [
      "Todo el plan Profesional en cada sede",
      "Ves todas tus sedes juntas o de a una",
      "Sabés qué sede no cargó el día",
      "Cada sede con sus precios y sus reglas",
      "Franquicias: cada franquiciado ve solo su sede",
    ],
  },
};

const DESTACADO: PlanId = "profesional";

// De menor a mayor, en el celu y en la compu: el plan se elige por barberos y sedes, y traen lo mismo.
const orden: { id: PlanId; clase: string }[] = [
  { id: "basico", clase: "" },
  { id: "profesional", clase: "" },
  { id: "multi", clase: "" },
];

function Lista({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-col gap-2">
      {items.map((f) => (
        <li key={f} className="flex items-start gap-2 text-[15px] leading-snug text-humo">
          <span className="text-flama font-bold" aria-hidden="true">✓</span>
          {f}
        </li>
      ))}
    </ul>
  );
}

export default function Planes({ sufijo }: { sufijo: string }) {
  return (
    <section id="planes" className="relative py-10 sm:py-20 lg:py-24 px-4 sm:px-6 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, color-mix(in srgb, var(--ign-2) 7%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <TituloSeccion etiqueta="Planes y precios" titulo="El mismo sistema en los tres" bajada="Elegís por barberos y sedes. Pagás en pesos, al dólar oficial. Sin comisión por reserva y sin permanencia." />

        <div data-cta className="grid lg:grid-cols-3 gap-6 items-start max-w-2xl lg:max-w-none">
          {orden.map(({ id, clase }) => {
            const plan = PLANES[id];
            const c = contenido[id];
            const visibles = c.features.slice(0, c.features.length > 6 ? 5 : 6);
            const ocultas = c.features.slice(visibles.length);
            const destacado = id === DESTACADO;
            return (
              <div
                key={id}
                className={`relative rounded-2xl flex flex-col p-5 sm:p-7 ${clase} ${
                  destacado
                    ? "border-2 border-flama/60 bg-grafito-2"
                    : "border border-borde-2 bg-grafito"
                }`}
              >
                {destacado && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-block whitespace-nowrap px-4 py-1 rounded-full btn-ign font-mono text-xs font-medium tracking-wide shadow-lg">
                      SIN TOPE DE BARBEROS
                    </span>
                  </div>
                )}

                <h3 className="text-filo font-extrabold text-xl">{plan.nombre}</h3>
                <p className="mt-1 text-humo text-[15px] leading-snug lg:min-h-[4.1rem] xl:min-h-[2.6rem]">{c.desc}</p>
                <p className="mt-4 flex items-baseline gap-2">
                  <span className="font-mono font-medium text-4xl text-filo">{usd(plan.mensual)}</span>
                  <span className="text-humo text-[15px]">{plan.porSede ? "/mes por sede" : "/mes"}</span>
                </p>
                <p className="mt-2 text-[15px] text-humo">
                  Puesta en marcha{" "}
                  {SETUP_SIN_CARGO ? (
                    <>
                      <s className="font-mono" aria-label={`de lista ${usd(plan.setup)}`}>{usd(plan.setup)}</s>{" "}
                      <span className="text-ok font-medium">gratis</span>
                    </>
                  ) : (
                    <span className="font-mono text-filo">{usd(plan.setup)}</span>
                  )}
                </p>
                <LinkWhatsApp
                  mensaje={`Hola Gonzalo, me interesa el plan ${plan.nombre} de CorteFlow${sufijo}`}
                  origen={`plan_${id}`}
                  className={`mt-5 inline-flex items-center justify-center h-[52px] rounded-xl font-bold text-base max-[349px]:text-[15px] lg:text-[15px] xl:text-base whitespace-nowrap ${
                    destacado ? "btn-ign" : "border border-humo-2 text-filo hover:bg-grafito-2"
                  }`}
                >
                  Preguntar por el {plan.nombre}
                </LinkWhatsApp>
                <Lista items={visibles} />
                {ocultas.length > 0 && (
                  <details className="faq mt-1">
                    <summary className="flex items-center min-h-11 cursor-pointer text-flama font-semibold text-[15px]">Ver las otras {ocultas.length}</summary>
                    <Lista items={ocultas} />
                  </details>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-[15px] text-humo leading-relaxed">
          <p>
            ¿No sabés cuál te sirve?{" "}
            <LinkWhatsApp
              mensaje={`Hola Gonzalo, no sé qué plan de CorteFlow me conviene. Tengo … barberos y … sedes${sufijo}`}
              origen="planes_duda"
              className="inline-flex items-center min-h-11 text-flama font-semibold hover:underline underline-offset-4"
            >
              Contanos cuántos barberos y sedes tenés y te decimos.
            </LinkWhatsApp>
          </p>
          <p>Cuenta como barbero todo el que corta y tiene agenda. En el Básico, la dirección web (tubarberia.com.ar) la registrás y la pagás vos.</p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-borde-2 to-transparent" aria-hidden="true" />
    </section>
  );
}
