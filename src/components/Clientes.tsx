import Image from "next/image";
import { BULLDOG_URL } from "@/lib/constants";
import HorasReserva from "@/components/HorasReserva";
import LinkMedido from "@/components/LinkMedido";
import MarcoNavegador from "@/components/MarcoNavegador";
import TituloSeccion from "@/components/TituloSeccion";

// Medido en el sistema de The Bulldog el 29/12/2026: 1.650 clientes activos con teléfono distinto;
// 2.103 reservas online creadas desde el 15/06/2026; 9 barberos activos en 3 sedes.
// NO publicar el total de cortes ni los cortes por mes: con el precio de su web, cualquiera saca
// cuánto factura. Tampoco comparar sedes entre sí.
const datos = [
  { valor: "+1.600", texto: "clientes en la base" },
  { valor: "+2.000", texto: "reservas online desde junio" },
  { valor: "9", texto: "barberos en 3 sedes" },
];

export default function Clientes() {
  return (
    <section className="relative py-10 sm:py-20 lg:py-24 px-4 sm:px-6 bg-grafito">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.1fr] gap-x-14 gap-y-8 items-center">
        <div>
          <TituloSeccion
            etiqueta="De dónde sale"
            titulo="Nació en The Bulldog, una barbería de verdad"
            bajada={
              <>
                Tres sedes en <strong className="text-filo font-medium">Olivos, Palermo y Belgrano</strong>. Ahí lo
                usamos todos los días para los turnos, la caja y los sueldos, y cada mejora se prueba primero ahí.
                <span className="hidden sm:inline">
                  {" "}
                  Hay sedes donde cada barbero cobra desde su celu y otra donde se carga todo desde el mostrador:
                  funciona de las dos formas.
                </span>
              </>
            }
          />
          <LinkMedido href={BULLDOG_URL} evento="click_ver_bulldog" origen="clientes" className="-mt-3 lg:-mt-6 inline-flex items-center gap-1 min-h-11 text-flama font-semibold hover:underline underline-offset-4">
            Ver la web de The Bulldog <span aria-hidden="true">→</span>
          </LinkMedido>
        </div>
        <div className="hidden lg:block">
          <MarcoNavegador direccion="thebulldogbarbershop.com">
            <Image src="/screenshots/bulldog-web.jpg" alt="Web de The Bulldog Barber Shop hecha con CorteFlow: su marca, sus colores y el botón Reservar turno." fill sizes="(min-width: 1024px) 590px, 100vw" className="object-cover object-top" />
          </MarcoNavegador>
        </div>
        <dl className="lg:col-span-2 grid grid-cols-3 gap-4 sm:gap-8 border-y border-borde-2 py-5 sm:py-7">
          {datos.map(({ valor, texto }) => (
            <div key={texto} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-[15px] sm:text-lg text-humo leading-snug">{texto}</dt>
              <dd className="font-heading font-extrabold text-[28px] sm:text-5xl lg:text-6xl text-filo leading-none tracking-tight">{valor}</dd>
            </div>
          ))}
        </dl>
        <div className="lg:col-span-2">
          <HorasReserva />
          <p className="mt-4 text-[15px] text-humo">
            Datos de The Bulldog al 29/12/2026. Horas: 888 reservas online, del 1/11 al 28/12.
          </p>
        </div>
      </div>
    </section>
  );
}
