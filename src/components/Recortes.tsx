import Image from "next/image";

type Foto = { src: string; ancho: number; alto: number; alt: string };

/**
 * Pantallas reales del sistema, recortadas para que se lean en el celu. Salen de
 * public/capturas/dueno-*-celu.webp (datos inventados): si cambia la captura, se recorta de nuevo.
 */
const recortes: { titulo: string; desc: string; marco: string; fotos: Foto[] }[] = [
  {
    titulo: "El cierre, barbero por barbero",
    desc: "Cuántos cortes hizo, con qué le pagaron y cuánto le toca.",
    marco: "items-start bg-[#111] pt-2",
    fotos: [
      {
        src: "/capturas/recorte-cierre.webp",
        ancho: 722,
        alto: 440,
        alt: "Cierre del día con datos de prueba: Nico hizo 7 cortes y su sueldo del día es $63.000, al 45 %.",
      },
    ],
  },
  {
    // Dos cuadros separados: son dos partes de la misma pantalla.
    titulo: "Efectivo por un lado, Mercado Pago por el otro",
    desc: "Con gastos y sueldos pagados ya descontados. Es la cuenta del mes, no el saldo del banco.",
    marco: "",
    fotos: [
      {
        src: "/capturas/recorte-efectivo.webp",
        ancho: 652,
        alto: 211,
        alt: "Panel del mes con datos de prueba: quedaron $2.677.400 en efectivo.",
      },
      {
        src: "/capturas/recorte-mp.webp",
        ancho: 652,
        alto: 211,
        alt: "En la misma pantalla: quedaron $3.500.600 en Mercado Pago.",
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
        alt: "Inicio de un barbero con datos de prueba: lleva ganados $57.600 hoy con 6 cortes, al 45 %.",
      },
    ],
  },
];

export default function Recortes() {
  return (
    <ul
      id="lo-que-ves-vos"
      tabIndex={0}
      aria-label="Pantallas del dueño"
      className="carrusel scroll-mt-28 lg:scroll-mt-44 -mx-4 px-4 scroll-px-4 pb-1 flex gap-3.5 overflow-x-auto snap-x snap-mandatory sm:-mx-6 sm:px-6 sm:scroll-px-6 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible"
    >
      {recortes.map(({ titulo, desc, marco, fotos }) => (
        <li key={titulo} className="snap-start shrink-0 w-[min(306px,84vw)] lg:w-auto">
          {/* `unoptimized`: ya están a su tamaño final (44 KB las cuatro); recomprimirlas borronea la letra. */}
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
    </ul>
  );
}
