import Image from "next/image";
import { BULLDOG_URL } from "@/lib/constants";
import LinkMedido from "@/components/LinkMedido";
import MarcoNavegador from "@/components/MarcoNavegador";
import TituloSeccion from "@/components/TituloSeccion";

// Medido en el sistema de The Bulldog el 28/12/2026: reservas online creadas del 01/11 al
// 26/12/2026: 866. Con la sede cerrada según su propio horario (domingos incluidos): 242 (27,9 %).
// Entre las 20 y las 10 h: 247 (28,5 %).
const datos = [
  { valor: "Más de 1 de cada 4", texto: "reservas online entra con la barbería cerrada" },
  { valor: "866 reservas online", texto: "en menos de dos meses, entre las 3 sedes" },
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
                usamos todos los días para los turnos, la caja y los sueldos, y cada mejora se prueba primero ahí. Hay
                sedes donde cada barbero cobra desde su celu y otra donde se carga todo desde el mostrador: funciona de
                las dos formas.
              </>
            }
          />
          <dl className="grid grid-cols-2 gap-6 border-t border-borde-2 pt-5">
            {datos.map(({ valor, texto }) => (
              <div key={valor} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-sm text-humo leading-snug">{texto}</dt>
                <dd className="font-mono text-xl sm:text-2xl text-filo leading-snug text-balance">{valor}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-humo">Reservas online de las 3 sedes de The Bulldog, del 1/11 al 26/12/2026.</p>
        </div>
        <div>
          <MarcoNavegador direccion="thebulldogbarbershop.com">
            <Image src="/screenshots/bulldog-landing.jpg" alt="Web de The Bulldog Barber Shop hecha con CorteFlow: su marca, sus colores y el botón Reservar turno." fill sizes="(min-width: 1024px) 590px, 100vw" className="object-cover object-top" />
          </MarcoNavegador>
          <LinkMedido href={BULLDOG_URL} evento="click_ver_bulldog" origen="clientes" className="mt-2 inline-flex items-center gap-1 min-h-11 text-flama font-semibold hover:underline underline-offset-4">
            Ver la web de The Bulldog <span aria-hidden="true">→</span>
          </LinkMedido>
        </div>
      </div>
    </section>
  );
}
