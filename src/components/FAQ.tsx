import TituloSeccion from "@/components/TituloSeccion";
import { PREGUNTAS } from "@/lib/faq";

// <details>/<summary>: las respuestas quedan en el HTML (Google las lee), anda sin
// JavaScript y el navegador ya dice si está abierta o cerrada. Las mismas preguntas
// van al JSON-LD FAQPage (Landing.tsx).
export default function FAQ() {
  return (
    <section id="preguntas" className="papel bg-papel text-navaja px-4 pt-11 pb-5 sm:px-6 sm:pt-20 sm:pb-0 lg:pt-24">
      <div className="max-w-6xl mx-auto lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-x-[72px] lg:items-start">
        <TituloSeccion papel margen="mb-5 sm:mb-8 lg:mb-0" titulo="Lo que todo dueño pregunta" />
        <div className="faq border-b border-raya-2">
          {PREGUNTAS.map(({ q, a }) => (
            <details key={q} className="border-t border-raya-2">
              <summary className="flex min-h-14 cursor-pointer select-none items-center justify-between gap-4 py-3">
                <span className="text-base font-semibold leading-snug text-navaja">{q}</span>
                <span className="faq-mas text-correccion text-2xl leading-none shrink-0 transition-transform duration-200" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="pr-8 pb-5 text-[15px] leading-relaxed text-tinta">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
