import Image from "next/image";
import MarcoCelular from "@/components/MarcoCelular";
import VideoCelular from "@/components/VideoCelular";
import Dueno from "@/components/Dueno";
import CtaMedio from "@/components/CtaMedio";
import TituloSeccion from "@/components/TituloSeccion";

// Videos grabados en el asistente de reserva real de The Bulldog,
// noviembre 2026. Se navega hasta el resumen y NUNCA se confirma la reserva.
const clips = [
  {
    src: "/videos/reserva-sede-servicio",
    poster: "/videos/reserva-sede-servicio.webp",
    titulo: "Elige sede y servicio",
    desc: "Ve el precio en efectivo y el de lista, y el de los días más baratos.",
    label:
      "Video de la reserva online de The Bulldog: el cliente elige la sede Belgrano y ve los servicios con su precio en efectivo y su precio de lista; después elige Corte.",
  },
  {
    src: "/videos/reserva-dia-hora",
    poster: "/videos/reserva-dia-hora.webp",
    titulo: "Elige día y hora",
    desc: "Solo aparecen los horarios libres de verdad. Puede elegir barbero o \"sin preferencia\".",
    label:
      "Video de la reserva online: el cliente elige el martes 10 de noviembre en la tira de días y después un horario libre de la tarde.",
  },
  {
    src: "/videos/reserva-resumen",
    poster: "/videos/reserva-resumen.webp",
    titulo: "Revisa y confirma",
    desc: "Un resumen con el precio de ese día. Cuatro pasos y listo, sin llamarte ni escribirte.",
    label:
      "Video de la reserva online: aparece el resumen del turno con sede, día, horario, servicio y el precio de ese martes en efectivo y de lista.",
  },
];

export default function Producto({ sufijo }: { sufijo: string }) {
  return (
    <section id="asi-se-ve" className="relative py-10 sm:py-20 lg:py-24 px-4 sm:px-6 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 50%, color-mix(in srgb, var(--ign-1) 10%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <TituloSeccion etiqueta="El producto real" titulo="Así se ve, en una barbería de verdad" bajada="Esto usan los clientes de The Bulldog para sacar turno. Grabado en el sistema real en noviembre de 2026." />

        <ol
          tabIndex={0}
          aria-label="La reserva en tres pasos"
          className="carrusel -mx-4 px-4 scroll-px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 sm:gap-8 sm:overflow-visible sm:pb-0"
        >
          {clips.map((c) => (
            <li key={c.src} className="snap-start shrink-0 w-[222px] sm:w-auto">
              <MarcoCelular className="w-full sm:max-w-[250px]">
                {/* Foto debajo del video: es lo que se ve hasta que arranca o con "reducir movimiento". */}
                <Image src={c.poster} alt="" fill sizes="246px" className="object-cover object-top" />
                <VideoCelular src={c.src} label={c.label} />
              </MarcoCelular>
              <h3 className="mt-4 text-filo font-bold text-lg">{c.titulo}</h3>
              <p className="mt-1 text-humo text-[15px] leading-relaxed">{c.desc}</p>
            </li>
          ))}
        </ol>

        <Dueno />
        <CtaMedio sufijo={sufijo} />
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-borde-2 to-transparent" aria-hidden="true" />
    </section>
  );
}
