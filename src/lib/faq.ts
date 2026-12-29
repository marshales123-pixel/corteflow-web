/**
 * Preguntas frecuentes: la MISMA lista se dibuja en la página (FAQ.tsx) y va al
 * JSON-LD FAQPage (lib/seo.ts). Google exige que lo del schema esté visible.
 */
export const PREGUNTAS: { q: string; a: string }[] = [
  {
    q: "¿Y si mis barberos no lo quieren usar?",
    a: "No hace falta que lo usen. Siguen anotando en la planilla y a la noche la pasa una sola persona, todo junto, no turno por turno. El sistema también te arma la hoja del día para imprimir, con tus barberos, servicios y precios. El que quiera entra desde el celu y ve sus turnos y cuánto lleva ganado hoy.",
  },
  {
    q: "Vi uno más barato. ¿Por qué este?",
    a: "Si solo necesitás turnos, uno más barato te alcanza. Este es para el que además quiere pasar la planilla y saber si el efectivo da, cambiar el descuento en efectivo según el día, tener calculado lo de cada barbero y una web con su marca. Te lo dejamos cargado nosotros. Y si ya usás otro y te deja bajar la lista de clientes, también la pasamos.",
  },
  {
    q: "¿Se adapta a mi barbería o es igual para todos?",
    a: "Se arma para la tuya: tu logo y tu color, tus servicios, los precios por sede y por día, los horarios, el porcentaje de cada barbero y qué puede ver cada uno. Si necesitás algo que no ves, contanos y te decimos si se puede.",
  },
  {
    q: "¿Quién ve mi caja?",
    a: "La ganancia del mes la ve solo el dueño. El encargado ve la caja y los gastos de su sede. Cada barbero ve sus turnos y cuánto lleva ganado él hoy, y vos elegís si también ve la agenda y la caja del día. Tus datos van en una base propia, separada de las otras barberías. Nosotros podemos entrar para instalarlo y ayudarte, y no le mostramos tus números a nadie.",
  },
  {
    q: "¿Y si no me sirve?",
    a: "Primero te lo mostramos, sin pagar nada. Si arrancás y después no te sirve, te das de baja avisando con 30 días. No hay permanencia y te exportamos los datos de tus clientes y turnos.",
  },
  {
    q: "¿Tengo que pagar en dólares?",
    a: "No. El precio está en dólares, pero pagás en pesos, al oficial del Banco Nación del día del pago, por transferencia o Mercado Pago. Si preferís pagar en dólares, también se puede.",
  },
  {
    q: "¿Cómo sé que mis barberos anotan todos los cortes?",
    a: "Cada corte queda con su barbero, su precio y su medio de pago. El cierre te marca los turnos que quedaron sin cobrar, el sistema señala los cortes raros (sin barbero, sin medio de pago o en $0) y guarda quién cambió cada turno y cuándo. Lo que ningún sistema puede ver es un corte que nadie anotó: ahí sirve comparar la agenda, la planilla y la plata contada.",
  },
  {
    q: "¿Les manda WhatsApp a mis clientes?",
    a: "Hoy no va incluido: lo estamos probando en The Bulldog. El cliente ve la confirmación en pantalla y se guarda el turno en su calendario. Vos le escribís desde el sistema con un toque, con el mensaje ya armado: para confirmarle, avisarle que le toca volver o pedirle una reseña.",
  },
  {
    q: "¿Sirve con Mercado Pago?",
    a: "Sí. Cobrás con tu QR o tu posnet de siempre y el sistema anota con qué pagó. En el panel ves cuánto de la ganancia del mes quedó en efectivo y cuánto en Mercado Pago. Es la cuenta del mes, no lo que hay hoy en el cajón ni en el banco. Por ahora no cobra señas.",
  },
  {
    q: "¿Cuánto tarda en quedar andando?",
    a: "Depende de cuántas sedes y servicios tengas. Te lo decimos antes de arrancar, y la carga la hacemos nosotros.",
  },
  {
    q: "¿Es una app? ¿Hay que bajar algo?",
    a: "No. Es una web: tus clientes reservan desde el link de tu barbería y vos y tus barberos entran desde el celu o la compu, con usuario y clave. No hay que instalar nada.",
  },
  {
    q: "¿Emite facturas?",
    a: "No factura en ARCA. Te dice cuánto cobró cada monotributo (por ejemplo, la tarjeta y el QR de un barbero a un CUIT y el resto a otro) para que se lo pases a tu contador.",
  },
  {
    q: "¿Y si el sistema falla un sábado a la mañana?",
    a: "Nos escribís por WhatsApp y te contestamos nosotros, no un robot. Y tu barbería sigue atendiendo: anotás en la planilla y se carga después.",
  },
];
