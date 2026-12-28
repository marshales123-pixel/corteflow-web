import BarraDemo from "@/components/BarraDemo";
import Clientes from "@/components/Clientes";
import Contacto from "@/components/Contacto";
import FAQ from "@/components/FAQ";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Pasos from "@/components/Pasos";
import Planes from "@/components/Planes";
import Producto from "@/components/Producto";
import { ANGULOS, HERO_COMUN, type Angulo } from "@/lib/angulos";
import { jsonLd } from "@/lib/seo";

/** La página entera. La usan la home y las versiones por anuncio (`/?a=caja|sueldos|turnos`). */
export default function Landing({ angulo }: { angulo?: Angulo }) {
  const textos = angulo ? ANGULOS[angulo] : HERO_COMUN;
  const sufijo = angulo ? ANGULOS[angulo].sufijo : "";
  return (
    <>
      <script
        type="application/ld+json"
        // "<" escapado: nada del texto puede cerrar el <script>.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, "\\u003c") }}
      />
      <Header sufijo={sufijo} />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <Hero textos={textos} />
        <Producto sufijo={sufijo} />
        <Features />
        <Clientes />
        <Planes sufijo={sufijo} />
        <Pasos />
        <FAQ />
        <Contacto sufijo={sufijo} />
      </main>
      <Footer sufijo={sufijo} />
      <BarraDemo sufijo={sufijo} />
    </>
  );
}
