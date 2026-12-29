import TituloSeccion from "@/components/TituloSeccion";
import {
  ArrowLeftRight,
  Banknote,
  BarChart3,
  Building2,
  Cake,
  CalendarCheck,
  CalendarClock,
  CalendarPlus,
  ClipboardCheck,
  ClipboardList,
  Coins,
  Compass,
  DoorOpen,
  FileSpreadsheet,
  Flame,
  Globe,
  HandCoins,
  LayoutGrid,
  Lock,
  NotebookPen,
  Printer,
  Receipt,
  RefreshCw,
  RotateCcw,
  ScanLine,
  Search,
  ShoppingBag,
  Smartphone,
  Star,
  Store,
  Tags,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

type Item = { icon: LucideIcon; title: string; desc: string };
type Bloque = { id: string; nombre: string; bajada: string; destacadas: Item[]; ademas: Item[] };

// Orden: lo que nadie más hace (la caja, los sueldos y la planilla) va primero.
// Reservar online lo hace cualquiera.
const bloques: Bloque[] = [
  {
    id: "caja",
    nombre: "La caja cuadra",
    bajada: "Efectivo, Mercado Pago, propinas, gastos y sueldos: lo mismo que anotás en el papel.",
    destacadas: [
      {
        icon: FileSpreadsheet,
        title: "La planilla del día, en una sola pantalla",
        desc: "A la noche pasás todo de una: cortes por barbero y medio de pago, pagos, propinas y gastos. Ponés la caja total del papel y, si no da, te avisa antes de guardar.",
      },
      {
        icon: ClipboardList,
        title: "El cierre, palote por palote",
        desc: "Cada barbero con la misma grilla de tu planilla, para encontrar el corte que falta. Contás el efectivo y ves si coincide.",
      },
      {
        icon: Wallet,
        title: "Sueldos calculados solos",
        desc: "Lo de cada barbero por sus cortes, con el plus del encargado, los feriados, la comisión por productos y los adelantos descontados. Revisás y registrás el pago de toda la quincena junta.",
      },
      {
        icon: Banknote,
        title: "Cuánto quedó en efectivo y cuánto en Mercado Pago",
        desc: "La ganancia del mes separada en dos, con los gastos y los sueldos pagados ya descontados. Es la cuenta del mes, no el saldo del banco.",
      },
    ],
    ademas: [
      {
        icon: HandCoins,
        title: "Préstamos y retiros, aparte",
        desc: "Lo que le prestás a un barbero no se mezcla con su sueldo: ves cuánto te debe, mes a mes. Y lo que retirás vos no figura como gasto.",
      },
      {
        icon: Tags,
        title: "Precio de lista y descuento en efectivo, como lo cobrás vos",
        desc: "La transferencia al precio de efectivo si querés, un descuento mayor los días flojos y un precio especial para fechas como el 24 y el 31 (ese te lo cargamos nosotros). Cada botón de cobro muestra cuánto cobrar.",
      },
      {
        icon: Printer,
        title: "Tu planilla, lista para imprimir",
        desc: "El sistema arma la hoja del día con tus barberos, tus servicios y tus precios. El encargado la llena como siempre.",
      },
      {
        icon: ShoppingBag,
        title: "Vendé productos sin perder la cuenta",
        desc: "Con el corte o sueltos, desde el mostrador. El stock de cada sede baja solo y la comisión queda a nombre del barbero que vendió.",
      },
      {
        icon: Coins,
        title: "Propinas por Mercado Pago sin líos",
        desc: "Entran por Mercado Pago y el barbero se las lleva en efectivo: quedan anotadas las dos cosas y la caja no se descuadra.",
      },
      {
        icon: Receipt,
        title: "Cuánto facturó cada monotributo",
        desc: "Separa a qué CUIT va cada cobro. No emite facturas: te da los totales para tu contador.",
      },
    ],
  },
  {
    id: "reservas",
    nombre: "Tus clientes reservan solos",
    bajada: "Con tu web, tu marca y tus precios. A cualquier hora, sin escribirte.",
    destacadas: [
      {
        icon: Globe,
        title: "Tu web, con tu marca",
        desc: "Tu nombre, tus colores y tus fotos, en su propia dirección (incluida desde el plan Profesional), con una página por sucursal para salir en Google. CorteFlow aparece solo en una firma chiquita al pie.",
      },
      {
        icon: CalendarCheck,
        title: "Turno en 4 pasos, a cualquier hora",
        desc: "Eligen sede, servicio, día, hora y barbero (o \"sin preferencia\") desde el celu. Solo ven horarios libres de verdad y el turno aparece en tu agenda.",
      },
      {
        icon: CalendarClock,
        title: "Si no puede venir, lo cambia él",
        desc: "Desde \"Mis turnos\", con su número: cambia el día y la hora o cancela, hasta 4 horas antes. Ese horario vuelve a quedar libre para otro.",
      },
    ],
    ademas: [
      {
        icon: Users,
        title: "Reserva para dos",
        desc: "Viene con un amigo o un hijo: reservan juntos, al mismo tiempo o uno después del otro.",
      },
      {
        icon: CalendarPlus,
        title: "El turno, en su calendario",
        desc: "Apenas reserva ve el resumen y lo agrega a su calendario de Google o del iPhone con un toque.",
      },
      {
        icon: Store,
        title: "Tus productos, en tu web",
        desc: "El cliente reserva la cera o el shampoo y lo retira y paga en el local. Vos elegís qué se ofrece en cada sede.",
      },
      {
        icon: DoorOpen,
        title: "El que entra sin turno, también",
        desc: "Un botón para atender al que entra de la calle y cobrarle en el momento.",
      },
      {
        icon: Cake,
        title: "Corte de cumpleaños",
        desc: "Si un cliente que ya vino tiene su fecha cargada y reserva el corte el día de su cumple, sale en $0 solo. Vos elegís si das días de gracia.",
      },
    ],
  },
  {
    id: "vuelven",
    nombre: "Más motivos para volver",
    bajada: "Sabés quién se está yendo, le das una razón para volver y ves de dónde llegan los nuevos.",
    destacadas: [
      {
        icon: ScanLine,
        title: "La tarjeta del cliente, en su celu",
        desc: "Sellos o puntos, como elijas en cada sede. El cliente la ve en tu web con su QR y tu barbero la escanea. Sin cartón y sin bajar nada. Con puntos, al que vuelve antes le suma más.",
      },
      {
        icon: RotateCcw,
        title: "\"Les toca volver\"",
        desc: "El sistema mira cada cuánto viene cada cliente y te muestra quién ya se atrasó. Le escribís por WhatsApp con un toque, con el mensaje armado.",
      },
      {
        icon: Star,
        title: "Pedir la reseña en Google, con un toque",
        desc: "Al terminar el corte tocás un botón y se abre WhatsApp con el mensaje y el link directo a la reseña de tu sucursal, listo para mandar. Y te armamos un cartel con QR para el mostrador.",
      },
    ],
    ademas: [
      {
        icon: Compass,
        title: "De dónde vienen tus clientes",
        desc: "Un link distinto para cada canal: sabés qué reservas llegaron por cada uno.",
      },
      {
        icon: Flame,
        title: "Qué horas te quedan vacías",
        desc: "Un mapa por día y hora, para saber cuándo conviene un descuento.",
      },
      {
        icon: BarChart3,
        title: "Cuántos vuelven y qué servicios dejan más",
        desc: "Ingresos, servicios, barberos y clientes que volvieron, sin Excel.",
      },
      {
        icon: Search,
        title: "Google Analytics y Search Console",
        desc: "Ves cuánta gente visita tu web y desde dónde llega. Queda configurado en el arranque.",
      },
    ],
  },
  {
    id: "equipo",
    nombre: "Tu equipo y tus sedes",
    bajada: "Cada uno entra con su usuario y vos ves todo, aunque no estés en el local.",
    destacadas: [
      {
        icon: Smartphone,
        title: "Tus barberos, desde el celu",
        desc: "Sin bajar nada: entran con su usuario, ven su agenda y cuánto llevan ganado hoy, y cobran en 2 toques. Vos elegís si cada barbero ve solo lo suyo o toda la agenda; lo que ganan los demás no lo ve.",
      },
      {
        icon: LayoutGrid,
        title: "Sabés qué sede no cargó",
        desc: "Una grilla con los últimos 7 días de cada sede: ves si un día quedó sin cargar o si la caja dio diferencia.",
      },
      {
        icon: ClipboardCheck,
        title: "Ves los cortes raros",
        desc: "Marca los que quedaron sin barbero, sin medio de pago o en $0, y guarda quién cambió cada turno y cuándo.",
      },
    ],
    ademas: [
      {
        icon: ArrowLeftRight,
        title: "Si lo atiende otro, se pasa el turno",
        desc: "El barbero que lo termina atendiendo se pone el turno a su nombre y lo cobra él. Lo prendés por sede.",
      },
      {
        icon: NotebookPen,
        title: "Gastos y propinas desde el celu",
        desc: "El barbero los anota en el momento, con topes. Corregir o borrar queda para el encargado. Lo prendés por sede.",
      },
      {
        icon: Lock,
        title: "Permisos por rol",
        desc: "El dueño ve todo; el encargado, la caja y los gastos de su sede; y vos elegís si cada barbero ve solo sus turnos o toda la agenda.",
      },
      {
        icon: Building2,
        title: "Varias sedes, un solo lugar",
        desc: "Las ves todas juntas o de a una. Si tenés franquicias, cada franquiciado ve solo la suya.",
      },
      {
        icon: RefreshCw,
        title: "Las mejoras te llegan solas",
        desc: "El sistema se actualiza sin que hagas nada, y las mejoras de tu plan no se cobran aparte.",
      },
    ],
  },
];

export default function Features() {
  return (
    <section id="funcionalidades" className="relative py-10 sm:py-20 lg:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <TituloSeccion
          etiqueta="Funcionalidades"
          titulo="Lo que tu barbería necesita, en serio"
          bajada="Turnos online los hace cualquiera. Esto está pensado para cómo se trabaja en una barbería argentina: planilla de papel, efectivo, Mercado Pago y barberos a comisión."
        />
        <div className="faq grid gap-3 lg:grid-cols-2 lg:gap-5 lg:items-start">
          {bloques.map((b) => (
            <details key={b.id} className="rounded-2xl border border-borde bg-grafito hover:border-borde-2 open:border-borde-2">
              <summary className="flex items-start justify-between gap-4 p-5 sm:p-6 cursor-pointer select-none rounded-2xl">
                <div>
                  <h3 className="text-filo font-bold text-lg sm:text-xl leading-snug">{b.nombre}</h3>
                  <p className="mt-1 text-humo text-[15px] leading-relaxed">{b.bajada}</p>
                </div>
                <span className="faq-mas text-flama text-2xl leading-none shrink-0 transition-transform duration-200" aria-hidden="true">+</span>
              </summary>
              <ul className="grid gap-4 px-5 sm:px-6 pb-6">
                {[...b.destacadas, ...b.ademas].map(({ icon: Icon, title, desc }) => (
                  <li key={title} className="flex gap-3">
                    <Icon className="w-5 h-5 text-flama shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-[15px] leading-relaxed text-humo"><span className="text-filo font-semibold">{title}.</span> {desc}</p>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
