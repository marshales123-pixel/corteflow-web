import Image from "next/image";
import type { TextosHero } from "@/lib/angulos";
import { DESDE_MENSUAL, SETUP_SIN_CARGO, usd } from "@/lib/precios";
import LinkWhatsApp from "@/components/LinkWhatsApp";
import MarcoCelular from "@/components/MarcoCelular";
import { WhatsAppIcon } from "@/components/iconos";

/** Alto reservado en el celu (ver `renglones` en lib/angulos.ts). Sin esto, el CLS sube a 0,146. */
const ALTO = { 1: "min-h-[1.1em] sm:min-h-0", 2: "min-h-[2.2em] sm:min-h-0" } as const;

const FOTO = {
  src: "/capturas/dueno-planilla-celu.webp",
  alt: "Carga de la planilla del día en CorteFlow, con datos de prueba: el total calculado coincide con el del papel.",
};

export default function Hero({ textos }: { textos: TextosHero }) {
  const foto = textos.foto ?? FOTO;
  return (
    <section id="inicio" className="relative overflow-hidden px-4 sm:px-6 pt-[84px] sm:pt-28 lg:pt-32 lg:pb-24">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 75% 45%, color-mix(in srgb, var(--ign-1) 10%, transparent) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl grid lg:grid-cols-[1.35fr_1fr] gap-8 lg:gap-12 items-center">
        <div>
          <p className="mb-4 flex items-center gap-2 text-sm text-humo">
            <span className="w-2 h-2 rounded-full gradient-bg shrink-0" aria-hidden="true" />
            Sistema para barberías · nació en The Bulldog
          </p>
          <h1 className="text-[31px] sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.1] text-filo">
            <span className={`block text-balance ${ALTO[textos.renglones[0]]}`}>{textos.h1[0]}</span>
            <span className={`block text-balance gradient-text ${ALTO[textos.renglones[1]]}`}>{textos.h1[1]}</span>
          </h1>
          <p className="mt-4 text-humo text-base sm:text-lg leading-relaxed max-w-xl">
            {textos.bajada}
          </p>
          <div data-cta className="mt-6 flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-2">
            <LinkWhatsApp
              mensaje={textos.whatsapp}
              origen="hero"
              className="inline-flex items-center justify-center gap-2 h-14 px-7 rounded-xl btn-ign font-bold text-[17px] sm:text-lg whitespace-nowrap glow"
            >
              <WhatsAppIcon size={20} />
              {textos.cta}
            </LinkWhatsApp>
            <a href={textos.ver.ancla} className="hidden sm:inline-flex items-center gap-1 h-11 text-flama font-semibold hover:underline underline-offset-4">
              {textos.ver.texto} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="mt-2 text-[15px] text-humo">
            <a href="#planes" className="inline-flex items-center min-h-11 underline underline-offset-4 decoration-borde-2 hover:text-filo">
              <span>
                Desde <span className="font-mono text-filo">{usd(DESDE_MENSUAL)}/mes</span>
                {SETUP_SIN_CARGO && " · setup sin cargo"}
                <span className="hidden sm:inline"> · sin permanencia</span>
              </span>
            </a>
          </p>
        </div>
        <div className="hero-foto flex justify-center lg:justify-end">
          <MarcoCelular className="w-[272px] sm:w-[290px]">
            <Image
              src={foto.src}
              alt={foto.alt}
              fill
              sizes="(min-width: 640px) 274px, 256px"
              loading="eager"
              fetchPriority="high"
              className="object-cover object-top"
            />
          </MarcoCelular>
        </div>
      </div>
    </section>
  );
}
