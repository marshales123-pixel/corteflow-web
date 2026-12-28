import type { Metadata } from "next";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SITE_URL, WHATSAPP_VISIBLE } from "@/lib/constants";

const TITULO = "Privacidad";
const DESCRIPCION = "Qué datos mide la web de CorteFlow, para qué y cómo pedir que se borren.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: "/privacidad" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: `${SITE_URL}/privacidad`,
    siteName: "CorteFlow",
    title: `${TITULO} | CorteFlow`,
    description: DESCRIPCION,
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITULO} | CorteFlow`,
    description: DESCRIPCION,
    images: ["/twitter-image"],
  },
};

function Bloque({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-filo font-bold text-xl leading-snug">{titulo}</h2>
      <div className="mt-2 grid gap-3 text-humo text-base leading-relaxed">{children}</div>
    </section>
  );
}

// Si se suma otra herramienta de medición (píxel de Meta, Google Analytics…), este texto se
// cambia ANTES de prenderla.
export default function Privacidad() {
  return (
    <>
      <Header base="/" />
      <main id="contenido" tabIndex={-1} className="outline-none px-4 sm:px-6 pt-24 lg:pt-32 pb-12 sm:pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <h1 className="text-[28px] sm:text-4xl lg:text-5xl font-extrabold text-filo leading-[1.12]">Privacidad</h1>
            <p className="mt-3 text-humo text-[15px]">Última actualización: 28 de diciembre de 2026</p>

            <Bloque titulo="Lo corto">
              <p>
                Esta web no tiene formularios, no te pide datos y no usa cookies para medir ni para publicidad. Si nos
                querés escribir, lo hacés por WhatsApp.
              </p>
            </Bloque>

            <Bloque titulo="Quién es el responsable">
              <p>Gonzalo Guarnieri, CorteFlow. Olivos, Buenos Aires, Argentina. WhatsApp: {WHATSAPP_VISIBLE}.</p>
            </Bloque>

            <Bloque titulo="Qué medimos">
              <p>
                Usamos Vercel Web Analytics, que funciona sin cookies. Vemos números generales: cuántas visitas hubo, qué
                página se vio, de qué sitio llegaron, el país, el tipo de dispositivo y qué botones se tocaron. No nos
                dice quién sos.
              </p>
              <p>
                Si llegás desde una publicación o un anuncio, el link puede traer unas palabras que indican el tema y la
                pieza (por ejemplo, «caja»). Las usamos para mostrarte un título acorde y para armar el mensaje de
                WhatsApp, que ves y podés cambiar antes de mandarlo.
              </p>
              <p>
                Vercel también aloja la página y, como cualquier servicio de este tipo, procesa datos técnicos de la
                conexión, como la dirección IP, para mostrarla y protegerla. Sus servidores pueden estar fuera de la
                Argentina.
              </p>
            </Bloque>

            <Bloque titulo="Si nos escribís por WhatsApp o Instagram">
              <p>
                Recibimos tu número o tu usuario, tu nombre de perfil y lo que nos cuentes. Lo usamos solo para
                contestarte y mostrarte CorteFlow. No lo vendemos ni se lo pasamos a nadie. WhatsApp e Instagram son de
                Meta y tienen sus propias políticas.
              </p>
            </Bloque>

            <Bloque titulo="Tus derechos">
              <p>
                Podés pedirnos ver, corregir o borrar tus datos, gratis, escribiéndonos por WhatsApp. En la Argentina te
                protege la Ley 25.326 de Protección de Datos Personales. Si creés que no la cumplimos, podés reclamar
                ante la Agencia de Acceso a la Información Pública (AAIP), que es el organismo de control.
              </p>
            </Bloque>

            <Bloque titulo="Los turnos de las barberías">
              <p>
                Esta página habla de corteflow.com. Si sacaste un turno en una barbería que usa CorteFlow, los datos de
                ese turno son de esa barbería: escribile a ella.
              </p>
            </Bloque>

            <Bloque titulo="Si esto cambia">
              <p>Si sumamos otra herramienta de medición, lo vamos a contar acá antes de usarla.</p>
            </Bloque>
          </div>
        </div>
      </main>
      <Footer base="/" />
    </>
  );
}
