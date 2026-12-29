/**
 * Preguntas frecuentes: la MISMA lista se dibuja en la página (FAQ.tsx) y va al
 * JSON-LD FAQPage (layout). Google exige que lo del schema esté visible.
 */
export const PREGUNTAS: { q: string; a: string }[] = [
  {
    q: "¿Sirve si hoy anoto todo en una planilla de papel?",
    a: "Sí, y no hay que dejarla. El sistema te arma la planilla del día para imprimir, con tus barberos, servicios y precios; el encargado la llena como siempre y a la noche se pasa todo junto, no turno por turno. Si la caja no da con el total del papel, te avisa antes de guardar.",
  },
  {
    q: "¿Cómo sé que mis barberos anotan todos los cortes?",
    a: "Cada corte queda con su barbero, su precio y su medio de pago. El cierre te marca los turnos que quedaron sin cobrar, el sistema señala los cortes raros (sin barbero, sin medio de pago o en $0) y guarda quién cambió cada turno y cuándo. Lo que ningún sistema puede ver es un corte que nadie anotó: ahí sirve comparar la agenda, la planilla y la plata contada.",
  },
  {
    q: "¿Les manda WhatsApp a mis clientes?",
    a: "Hoy no va incluido. En The Bulldog estamos probando un asistente que contesta y saca turnos, y un recordatorio el día del turno. Mientras tanto, el cliente ve la confirmación en pantalla y se guarda el turno en su calendario, y vos le escribís desde el sistema con un toque y el mensaje armado: para confirmarle, avisarle que le toca volver o pedirle una reseña.",
  },
  {
    q: "¿Sirve con Mercado Pago?",
    a: "Sí. Cobrás con tu QR o tu posnet de siempre y el sistema anota con qué pagó. Cada servicio tiene su precio de lista y su descuento en efectivo, y en el panel ves cuánto de la ganancia del mes quedó en efectivo y cuánto en Mercado Pago. Es la cuenta del mes, no el saldo de tu cuenta. Por ahora no cobra señas.",
  },
  {
    q: "¿Yo tengo que configurar todo?",
    a: "No. Te lo dejamos funcionando nosotros: cargamos tus barberos, servicios, precios, horarios y sucursales, y te mostramos cómo se usa. El tiempo depende de cuántas sedes y servicios tengas; te lo decimos antes de arrancar.",
  },
  {
    q: "¿Lo puedo ver antes de pagar?",
    a: "Sí. Escribinos por WhatsApp y te lo mostramos, pensando en cómo trabaja tu barbería.",
  },
  {
    q: "¿Es una app? ¿Hay que bajar algo?",
    a: "No. Es una web: tus clientes reservan desde el link de tu barbería y vos y tus barberos entran desde el celu o la compu, con usuario y clave. No hay que instalar nada.",
  },
  {
    q: "¿Mis barberos ven cuánto gana el negocio?",
    a: "No. La ganancia del mes la ve solo el dueño. El encargado ve la caja y los gastos de su sede. Cada barbero ve sus turnos y cuánto lleva ganado él hoy, y vos elegís si ve solo lo suyo o también la agenda y la caja del día de la sede.",
  },
  {
    q: "¿Emite facturas?",
    a: "No factura en ARCA. Te dice cuánto cobró cada monotributo (por ejemplo, la tarjeta y el QR de un barbero a un CUIT y el resto a otro) para que se lo pases a tu contador.",
  },
  {
    q: "¿Mis datos están seguros? ¿Quién los ve?",
    a: "Cada barbería tiene su propia base de datos, separada de las demás. Adentro, cada uno entra con su usuario y sus permisos, y queda registrado quién cambió cada turno y cuándo. Si querés más seguridad, activás un código en el celu además de la clave.",
  },
  {
    q: "¿Y si alguien me llena la agenda de turnos truchos?",
    a: "Cada número de teléfono puede tener hasta 3 turnos activos a la vez y hay un límite de reservas por conexión. No lo hace imposible, pero sí mucho más difícil.",
  },
  {
    q: "¿Y si el sistema falla un sábado a la mañana?",
    a: "Nos escribís por WhatsApp y te contestamos nosotros, no un robot. Y tu barbería sigue atendiendo: anotás en la planilla y se carga después.",
  },
  {
    q: "¿El precio es en dólares? ¿Cómo pago? ¿Y si me quiero ir?",
    a: "Los precios están en dólares para mantenerlos estables, pero pagás en pesos al dólar oficial del Banco Nación del día del pago, o en dólares si preferís, por transferencia o Mercado Pago. No hay permanencia: te das de baja cuando quieras, avisando con 30 días, y te exportamos los datos de tus clientes y turnos.",
  },
];
