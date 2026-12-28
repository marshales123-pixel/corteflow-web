import TituloSeccion from "@/components/TituloSeccion";

const pasos = [
  {
    numero: "01",
    titulo: "Nos escribís por WhatsApp",
    desc: "Nos contás cómo es tu barbería: cuántos barberos, qué servicios, precios y horarios. Con una charla corta alcanza.",
  },
  {
    numero: "02",
    titulo: "Te lo dejamos funcionando",
    desc: "Cargamos barberos, servicios, precios, horarios y sucursales, armamos tu web y te mostramos cómo se usa.",
  },
  {
    numero: "03",
    titulo: "Arrancás con lo que ya hacés",
    desc: "Compartís el link para que reserven solos y a la noche pasás la planilla de siempre. No hay que cambiar la forma de trabajar.",
  },
];

export default function Pasos() {
  return (
    <section className="relative py-10 sm:py-20 lg:py-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <TituloSeccion etiqueta="Cómo funciona" titulo="Te lo dejamos funcionando nosotros" bajada="No necesitás saber nada de tecnología. Nosotros nos encargamos de todo." />

        <ol className="relative grid sm:grid-cols-3 gap-8">
          {pasos.map(({ numero, titulo, desc }) => (
            <li key={numero} className="flex sm:flex-col items-start gap-4">
              <div className="relative w-11 h-11 rounded-xl border border-borde-2 bg-grafito flex items-center justify-center shrink-0">
                <span className="text-flama font-mono font-medium text-base" aria-hidden="true">{numero}</span>
              </div>
              <div>
                <h3 className="text-filo font-bold text-lg mb-1">{titulo}</h3>
                <p className="text-humo text-[15px] leading-relaxed">{desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-borde-2 to-transparent" aria-hidden="true" />
    </section>
  );
}
