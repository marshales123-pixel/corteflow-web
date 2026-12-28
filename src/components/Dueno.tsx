import Image from "next/image";
import MarcoCelular from "@/components/MarcoCelular";
import MarcoNavegador from "@/components/MarcoNavegador";
import TituloSeccion from "@/components/TituloSeccion";

/** Fotos en public/capturas/{id}-celu.webp (780×1688) y {id}-compu.webp (2000×1250), con datos inventados. */
type Pantalla = { id: string; titulo: string; desc: string; alt: string; celu: boolean; compu: boolean; clase?: string };

// En el celu y la tablet van 3 (la planilla ya está en el hero), con el cierre primero. En la
// compu, las 4: las que tienen foto de compu ocupan 8 columnas y los celulares, 4.
const pantallas: Pantalla[] = [
  {
    id: "dueno-planilla",
    celu: false,
    compu: true,
    clase: "hidden lg:block",
    titulo: "La planilla, cargada",
    desc: "Ponés el total de tu papel y el sistema lo compara con lo que calculó. En verde: coincide.",
    alt: "Carga de la planilla del día con datos de prueba: el sistema calcula la caja y dice que coincide con el papel.",
  },
  {
    id: "dueno-ganancia",
    celu: true,
    compu: false,
    titulo: "Efectivo por un lado, Mercado Pago por el otro",
    desc: "Con gastos y sueldos pagados ya descontados. Es la cuenta del mes, no el saldo del banco.",
    alt: "Panel del mes con datos de prueba: cuánto quedó en efectivo y cuánto en Mercado Pago.",
  },
  {
    id: "dueno-barbero",
    celu: true,
    compu: false,
    titulo: "Cada barbero, lo suyo",
    desc: "Sus turnos y cuánto lleva ganado hoy. Vos elegís si ve solo lo suyo o toda la agenda.",
    alt: "Inicio de un barbero en el celular con datos de prueba: sus turnos y cuánto lleva ganado hoy.",
  },
  {
    id: "dueno-cierre",
    celu: true,
    compu: true,
    clase: "order-first lg:order-none",
    titulo: "El cierre, palote por palote",
    desc: "Barbero por barbero, con la grilla de tu planilla. Si falta un corte, ves dónde.",
    alt: "Cierre del día con datos de prueba: tabla de un barbero con sus servicios y medios de pago.",
  },
];

export default function Dueno() {
  return (
    <div id="lo-que-ves-vos" className="mt-14 lg:mt-24">
      <TituloSeccion nivel="h3" titulo="Y lo que ve el dueño" bajada="Pantallas reales del sistema, con datos de prueba." />
      <ul
        tabIndex={0}
        aria-label="Pantallas del dueño"
        className="carrusel -mx-4 px-4 scroll-px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16 lg:overflow-visible lg:items-center"
      >
        {pantallas.map((p) => (
          <li key={p.id} className={`snap-start shrink-0 w-[246px] lg:w-auto ${p.compu ? "lg:col-span-8" : "lg:col-span-4"} ${p.clase ?? ""}`}>
            {/* La foto que no se ve en este ancho no se baja: es lazy y está oculta. */}
            {p.celu && (
              <MarcoCelular className={`w-full lg:w-[250px] lg:mx-auto ${p.compu ? "lg:hidden" : ""}`}>
                <Image src={`/capturas/${p.id}-celu.webp`} alt={p.alt} fill sizes="246px" className="object-cover object-top" />
              </MarcoCelular>
            )}
            {p.compu && (
              <MarcoNavegador direccion="tubarberia.com/dashboard" className="hidden lg:block">
                <Image src={`/capturas/${p.id}-compu.webp`} alt={p.alt} fill sizes="(min-width: 1024px) 760px, 1px" className="object-cover object-top" />
              </MarcoNavegador>
            )}
            <h4 className={`mt-4 text-filo font-bold text-lg leading-snug ${p.compu ? "" : "lg:text-center"}`}>{p.titulo}</h4>
            <p className={`mt-1 text-humo text-[15px] leading-relaxed ${p.compu ? "" : "lg:text-center"}`}>{p.desc}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
