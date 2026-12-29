import Image from "next/image";
import Carrusel from "@/components/Carrusel";

type Foto = { src: string; ancho: number; alto: number; alt: string };

/**
 * Pantallas reales del sistema, recortadas para que se lean en el celu. Todas de la misma barbería
 * inventada que la portada: cortes a $15.800 y barberos al 50 %. Si cambia una cuenta, cambian todas.
 */
const recortes: { titulo: string; desc: string; marco: string; fotos: Foto[] }[] = [
  {
    titulo: "El sueldo, con la cuenta hecha",
    desc: "Sus cortes, su porcentaje y lo que ya se llevó. Vos revisás y pagás.",
    marco: "items-center bg-[#111]",
    fotos: [
      {
        src: "/capturas/recorte-sueldo.webp",
        ancho: 712,
        alto: 471,
        alt: "Sueldo de Nico con datos de prueba: 7 cortes por $110.600, comisión del 50 % $55.300, menos $20.000 de adelanto. A pagar: $35.300.",
      },
    ],
  },
  {
    // Dos cuadros separados: son dos partes de la misma pantalla.
    titulo: "Efectivo por un lado, Mercado Pago por el otro",
    desc: "Con gastos y sueldos pagados ya descontados. Es la cuenta del mes, no lo que hay hoy en el cajón ni en el banco.",
    marco: "",
    fotos: [
      {
        src: "/capturas/recorte-efectivo.webp",
        ancho: 652,
        alto: 211,
        alt: "Panel del mes con datos de prueba: quedaron $3.162.400 en efectivo.",
      },
      {
        src: "/capturas/recorte-mp.webp",
        ancho: 652,
        alto: 211,
        alt: "En la misma pantalla: quedaron $997.400 en Mercado Pago.",
      },
    ],
  },
  {
    titulo: "Cada barbero ve lo que lleva ganado",
    desc: "Desde su celu. Vos elegís si ve solo sus turnos o toda la agenda.",
    marco: "items-center bg-navaja",
    fotos: [
      {
        src: "/capturas/recorte-barbero.webp",
        ancho: 722,
        alto: 322,
        alt: "Inicio de un barbero con datos de prueba: lleva ganados $47.400 hoy con 6 cortes, al 50 %.",
      },
    ],
  },
];

export default function Recortes() {
  return (
    <Carrusel
      id="lo-que-ves-vos"
      etiqueta="Pantallas del dueño"
      className="scroll-mt-28 lg:scroll-mt-44 -mx-4 px-4 scroll-px-4 pb-1 flex gap-3.5 overflow-x-auto snap-x snap-mandatory sm:-mx-6 sm:px-6 sm:scroll-px-6 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible"
    >
      {recortes.map(({ titulo, desc, marco, fotos }) => (
        <li key={titulo} className="snap-start shrink-0 w-[min(306px,84vw)] lg:w-auto">
          {/* `unoptimized`: ya están a su tamaño final (53 KB las cuatro); recomprimirlas borronea la letra. */}
          {fotos.length === 1 ? (
            <div className={`flex h-[208px] lg:h-[244px] overflow-hidden rounded-[14px] border border-borde-2 ${marco}`}>
              <Image src={fotos[0].src} alt={fotos[0].alt} width={fotos[0].ancho} height={fotos[0].alto} unoptimized className="w-full h-auto" />
            </div>
          ) : (
            <div className="flex h-[208px] lg:h-[244px] flex-col gap-2.5">
              {fotos.map((f) => (
                <Image key={f.src} src={f.src} alt={f.alt} width={f.ancho} height={f.alto} unoptimized className="min-h-0 w-full flex-1 rounded-[14px] border border-borde-2 object-cover object-left" />
              ))}
            </div>
          )}
          <h3 className="mt-3.5 text-lg font-bold leading-snug text-filo">{titulo}</h3>
          <p className="mt-1 text-[15px] leading-normal text-humo">{desc}</p>
        </li>
      ))}
    </Carrusel>
  );
}
