import TituloSeccion from "@/components/TituloSeccion";
import { PLANES, SETUP_SIN_CARGO, usd, type PlanId } from "@/lib/precios";
import LinkWhatsApp from "@/components/LinkWhatsApp";

const contenido: Record<PlanId, { desc: string; features: string[] }> = {
  basico: {
    desc: "Para arrancar: tu web y los turnos online de una sede.",
    features: [
      "1 sede",
      "Tu web con tu marca y página para Google",
      "Turnos online en 4 pasos, a cualquier hora",
      "Agenda por barbero",
      "\"Mis turnos\": el cliente cancela o cambia solo",
      "Reserva para dos y corte de cumpleaños",
      "El turno en el calendario del cliente",
      "Google Analytics y Search Console",
    ],
  },
  profesional: {
    desc: "Para una sede: todo lo del Básico más la caja, los sueldos y los clientes que vuelven.",
    features: [
      "1 sede",
      "Todo el plan Básico",
      "Planilla del día en una sola pantalla, y lista para imprimir",
      "Cierre del día y arqueo de caja",
      "Sueldos, comisiones, adelantos y préstamos",
      "La ganancia separada en efectivo y Mercado Pago",
      "Precio de lista y descuento en efectivo, también por día",
      "Productos con stock, en el local y en tu web",
      "Cuánto facturó cada monotributo",
      "Tus barberos, desde el celu",
      "Tarjeta del cliente con sellos o puntos",
      "\"Les toca volver\", reseñas y estadísticas",
    ],
  },
  multi: {
    desc: "Para barberías con varias sedes o franquicias. Todo el Profesional en cada sede.",
    features: [
      `Desde ${PLANES.multi.sedesMinimas} sedes`,
      "Todo el plan Profesional en cada sede",
      "Ves todas tus sedes juntas o de a una",
      "Sabés qué sede no cargó el día",
      "Cada sede con sus precios y sus reglas",
      "Franquicias: cada franquiciado ve solo su sede",
    ],
  },
};

const DESTACADO: PlanId = "profesional";

// Orden del celu, que es también el del teclado y el del lector de pantalla: el recomendado
// primero. En la compu las tarjetas van Básico, Profesional, Multi.
const orden: { id: PlanId; clase: string }[] = [
  { id: "profesional", clase: "lg:order-2" },
  { id: "basico", clase: "lg:order-1" },
  { id: "multi", clase: "lg:order-3" },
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
        <TituloSeccion etiqueta="Planes y precios" titulo="Elegí el que va con tu barbería" bajada="Pagás por sucursal: sin cargo por barbero ni comisión por reserva o por cliente nuevo. Sin permanencia, sin sorpresas." />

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
                    <span className="px-4 py-1 rounded-full btn-ign font-mono text-xs font-medium tracking-wide shadow-lg">
                      RECOMENDADO
                    </span>
                  </div>
                )}

                <h3 className="text-filo font-extrabold text-xl">{plan.nombre}</h3>
                <p className="mt-1 text-humo text-[15px] leading-snug lg:min-h-[4.1rem]">{c.desc}</p>
                <p className="mt-4 flex items-baseline gap-2">
                  <span className="font-mono font-medium text-4xl text-filo">{usd(plan.mensual)}</span>
                  <span className="text-humo text-[15px]">{plan.porSede ? `/mes por sede, desde ${plan.sedesMinimas}` : "/mes"}</span>
                </p>
                <p className="mt-2 text-[15px] text-humo">
                  Setup{" "}
                  {SETUP_SIN_CARGO ? (
                    <>
                      <s className="font-mono" aria-label={`de lista ${usd(plan.setup)}`}>{usd(plan.setup)}</s>{" "}
                      <span className="text-ok font-medium">sin cargo</span>
                    </>
                  ) : (
                    <span className="font-mono text-filo">{usd(plan.setup)}</span>
                  )}
                </p>
                <LinkWhatsApp
                  mensaje={`Hola Gonzalo, me interesa el plan ${plan.nombre} de CorteFlow${sufijo}`}
                  origen={`plan_${id}`}
                  className={`mt-5 inline-flex items-center justify-center h-[52px] rounded-xl font-bold text-base ${
                    destacado ? "btn-ign" : "border border-humo-2 text-filo hover:bg-grafito-2"
                  }`}
                >
                  Consultar por {plan.nombre}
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
          <p>Las mejoras nuevas te llegan sin pagar de más.</p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-borde-2 to-transparent" aria-hidden="true" />
    </section>
  );
}
