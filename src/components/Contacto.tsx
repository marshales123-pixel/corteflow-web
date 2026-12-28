import { SETUP_SIN_CARGO } from "@/lib/precios";
import { INSTAGRAM_URL, WHATSAPP_VISIBLE } from "@/lib/constants";
import Logo from "@/components/Logo";
import LinkMedido from "@/components/LinkMedido";
import LinkWhatsApp from "@/components/LinkWhatsApp";
import TituloSeccion from "@/components/TituloSeccion";
import { WhatsAppIcon, InstagramIcon } from "@/components/iconos";

export default function Contacto({ sufijo }: { sufijo: string }) {
  return (
    <section id="contacto" className="relative py-10 sm:py-20 lg:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-x-14 items-center">
        <TituloSeccion etiqueta="Contacto" titulo="¿Lo vemos con tu barbería?" bajada="Hablá directo con Gonzalo, el que lo hizo. Tiene una barbería, así que sabe de qué le hablás." />
        <div data-cta className="rounded-2xl border border-borde-2 bg-grafito p-5 sm:p-8">
          <div className="flex items-center gap-4">
            <Logo size={56} />
            <div>
              <h3 className="text-filo font-extrabold text-xl">Gonzalo Guarnieri</h3>
              <p className="text-humo text-[15px]">Fundador · Olivos, Buenos Aires</p>
            </div>
          </div>
          <LinkWhatsApp
            mensaje={`Hola Gonzalo, quiero arrancar con CorteFlow en mi barbería${sufijo}`}
            origen="contacto_cta"
            className="mt-5 flex items-center justify-center gap-2 h-14 rounded-xl btn-ign font-bold text-[17px] glow"
          >
            <WhatsAppIcon size={20} />
            Quiero verlo con mi barbería
          </LinkWhatsApp>
          {SETUP_SIN_CARGO && <p className="mt-3 text-center text-[15px] text-humo">Hoy el setup va sin cargo.</p>}
          <p className="mt-2 flex flex-wrap items-center justify-between gap-x-6 text-[15px]">
            <span className="font-mono text-humo">{WHATSAPP_VISIBLE}</span>
            <LinkMedido href={INSTAGRAM_URL} evento="click_instagram" origen="contacto" className="inline-flex items-center gap-2 min-h-11 text-filo font-semibold hover:underline underline-offset-4">
              <InstagramIcon size={16} />
              @corteflow.ar
            </LinkMedido>
          </p>
        </div>
      </div>
    </section>
  );
}
