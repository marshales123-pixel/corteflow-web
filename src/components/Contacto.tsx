import { SETUP_SIN_CARGO } from "@/lib/precios";
import { INSTAGRAM_URL, WHATSAPP_VISIBLE } from "@/lib/constants";
import LinkMedido from "@/components/LinkMedido";
import LinkWhatsApp from "@/components/LinkWhatsApp";
import Palotes from "@/components/Palotes";
import TituloSeccion from "@/components/TituloSeccion";
import { WhatsAppIcon, InstagramIcon } from "@/components/iconos";

/** Cierra la página sobre el mismo papel que las preguntas. */
export default function Contacto({ sufijo }: { sufijo: string }) {
  const palotes = "h-11 max-[379px]:h-9 lg:h-24";
  return (
    <section id="contacto" className="papel bg-papel text-navaja px-4 pt-11 pb-12 sm:px-6 sm:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto grid gap-[22px] lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-x-[72px]">
        <TituloSeccion
          papel
          margen=""
          titulo="¿La caja de anoche te cerró?"
          bajada="Hablá directo con Gonzalo, el que lo hizo. Tiene una barbería, así que sabe de qué le hablás."
        />
        <div
          aria-hidden="true"
          className="flex max-w-[400px] items-center justify-between lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:max-w-[470px] lg:flex-wrap lg:justify-start lg:gap-x-[34px] lg:gap-y-[30px] lg:justify-self-end"
        >
          {[0, 1, 2, 3].map((i) => (
            <Palotes key={i} cantidad={5} semilla={i} className={palotes} />
          ))}
          <Palotes cantidad={1} semilla={2} circulo="ultimo" className={palotes} />
        </div>
        <div data-cta>
          <LinkWhatsApp
            mensaje={`Hola Gonzalo, leí la web de CorteFlow y quiero verlo con mi barbería${sufijo}`}
            origen="contacto_cta"
            className="flex sm:inline-flex h-14 items-center justify-center gap-2 rounded-xl btn-ign px-7 text-[17px] max-[379px]:px-3.5 max-[379px]:text-base font-bold whitespace-nowrap"
          >
            <WhatsAppIcon size={20} />
            Quiero verlo con mi barbería
          </LinkWhatsApp>
          {SETUP_SIN_CARGO && <p className="mt-3 text-[15px] text-tinta">Hoy la puesta en marcha es gratis.</p>}
          <p className="mt-1 flex flex-wrap items-center justify-between gap-x-6 text-[15px] sm:justify-start">
            <span className="font-mono text-tinta">{WHATSAPP_VISIBLE}</span>
            <LinkMedido href={INSTAGRAM_URL} evento="click_instagram" origen="contacto" className="inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-raya-2 underline-offset-4 hover:decoration-navaja">
              <InstagramIcon size={16} />
              @corteflow.ar
            </LinkMedido>
          </p>
        </div>
      </div>
    </section>
  );
}
