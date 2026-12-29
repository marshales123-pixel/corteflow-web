import Image from "next/image";
import { BULLDOG_URL } from "@/lib/constants";
import Carrusel from "@/components/Carrusel";
import HorasReserva from "@/components/HorasReserva";
import LinkMedido from "@/components/LinkMedido";
import MarcoCelular from "@/components/MarcoCelular";
import MarcoNavegador from "@/components/MarcoNavegador";
import TituloSeccion from "@/components/TituloSeccion";
import VideoCelular from "@/components/VideoCelular";

// Medido en el sistema de The Bulldog el 29/12/2026: 1.650 clientes activos con teléfono distinto;
// 2.103 reservas online creadas desde el 15/06/2026; 9 barberos activos en 3 sedes.
// No publicar cortes totales ni por mes, ni comparar sedes entre sí.
const datos = [
  { valor: "+1.600", texto: "clientes en la base" },
  { valor: "+2.000", texto: "reservas online desde junio" },
  { valor: "9", texto: "barberos en 3 sedes" },
];

// Videos grabados en el asistente de reserva real de The Bulldog,
// noviembre 2026. Se navega hasta el resumen y NUNCA se confirma la reserva.
const clips = [
  {
    src: "/videos/reserva-sede-servicio",
    titulo: "Elige sede y servicio",
    desc: "Ve el precio en efectivo y el de lista, y el de los días más baratos.",
    label:
      "Video de la reserva online de The Bulldog: el cliente elige la sede Belgrano y ve los servicios con su precio en efectivo y su precio de lista; después elige Corte.",
  },
  {
    src: "/videos/reserva-dia-hora",
    titulo: "Elige día y hora",
    desc: "Solo aparecen los horarios libres de verdad. Puede elegir barbero o \"sin preferencia\".",
    label:
      "Video de la reserva online: el cliente elige el martes 10 de noviembre en la tira de días y después un horario libre de la tarde.",
  },
  {
    src: "/videos/reserva-resumen",
    titulo: "Revisa y confirma",
    desc: "Un resumen con el precio de ese día. Cuatro pasos y listo, sin llamarte ni escribirte.",
    label:
      "Video de la reserva online: aparece el resumen del turno con sede, día, horario, servicio y el precio de ese martes en efectivo y de lista.",
  },
];

/** The Bulldog: dónde se usa, cuánto y cómo reservan ahí los clientes. */
export default function Clientes() {
  return (
    <section id="asi-se-ve" className="relative bg-grafito px-4 pt-11 pb-10 sm:px-6 sm:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="lg:grid lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
          <div>
            <TituloSeccion
              margen=""
              titulo="Lo usamos en nuestra barbería"
              bajada={
                <>
                  Es The Bulldog, con tres sedes:{" "}
                  <strong className="text-filo font-medium">Olivos, Palermo y Belgrano</strong>. Hay sedes donde cada
                  barbero cobra desde su celu y otra donde se carga todo desde el mostrador: funciona de las dos formas.
                </>
              }
            />
            <LinkMedido href={BULLDOG_URL} evento="click_ver_bulldog" origen="clientes" className="inline-flex items-center gap-1 min-h-11 text-flama font-semibold hover:underline underline-offset-4">
              Ver la web de The Bulldog <span aria-hidden="true">→</span>
            </LinkMedido>
          </div>
          <div className="hidden lg:block">
            <MarcoNavegador direccion="thebulldogbarbershop.com">
              <Image src="/screenshots/bulldog-web.jpg" alt="Web de The Bulldog Barber Shop hecha con CorteFlow: su marca, sus colores y el botón Reservar turno." fill sizes="(min-width: 1024px) 590px, 100vw" className="object-cover object-top" />
            </MarcoNavegador>
          </div>
        </div>

        <dl className="mt-5 sm:mt-8 lg:mt-14 grid grid-cols-3 gap-4 sm:gap-8 border-y border-borde-2 py-5 sm:py-7">
          {datos.map(({ valor, texto }) => (
            <div key={texto} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-[15px] sm:text-lg text-humo leading-snug">{texto}</dt>
              <dd className="font-heading font-extrabold text-2xl min-[360px]:text-[28px] sm:text-5xl lg:text-6xl text-filo leading-none tracking-tight">{valor}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 sm:mt-14 lg:mt-16 grid gap-y-9 sm:gap-y-14 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_368px] lg:gap-x-10 xl:gap-x-14 lg:items-start">
          <div id="reserva" className="min-w-0">
            <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight text-filo">Así reservan tus clientes</h3>
            <p className="mt-2 text-[15px] leading-snug text-humo">Grabado en The Bulldog, en noviembre de 2026.</p>
            <Carrusel
              como="ol"
              etiqueta="La reserva en tres pasos"
              className="mt-[18px] -mx-4 px-4 scroll-px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible lg:gap-[18px]"
            >
              {clips.map((c) => (
                <li key={c.src} className="snap-start shrink-0 w-[222px] sm:w-auto">
                  <MarcoCelular cortado>
                    {/* Foto debajo del video: es lo que se ve hasta que arranca o con "reducir movimiento". */}
                    <Image src={`${c.src}.webp`} alt="" fill sizes="246px" className="object-cover object-top" />
                    <VideoCelular src={c.src} titulo={c.titulo} label={c.label} />
                  </MarcoCelular>
                  <h4 className="border-t border-borde-2 pt-3.5 text-lg font-bold leading-snug text-filo">{c.titulo}</h4>
                  <p className="mt-1 text-humo text-[15px] leading-relaxed">{c.desc}</p>
                </li>
              ))}
            </Carrusel>
          </div>
          <div>
            <HorasReserva />
            <p className="mt-4 text-[15px] text-humo">
              Datos de The Bulldog al 29/12/2026. Horas: 888 reservas online, del 1/11 al 28/12.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
