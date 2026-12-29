"use client";

import { useEffect, useState } from "react";
import { DESDE_MENSUAL, usd } from "@/lib/precios";
import LinkWhatsApp from "@/components/LinkWhatsApp";
import { WhatsAppIcon } from "@/components/iconos";

/**
 * Barra fija del celu (< lg): aparece cuando ningún botón grande de WhatsApp ([data-cta]) está en
 * pantalla. Si tocan la planilla de ejemplo ([data-planilla]) se corre, y vuelve cuando la pasan.
 */
export default function BarraDemo({ sufijo }: { sufijo: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const planilla = document.querySelector("[data-planilla]");
    const aLaVista = new Set<Element>();
    let usandoPlanilla = false;
    const decidir = () => setVisible(aLaVista.size === 0 && !usandoPlanilla);

    const obs = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.target === planilla) usandoPlanilla &&= e.isIntersecting;
        else if (e.isIntersecting) aLaVista.add(e.target);
        else aLaVista.delete(e.target);
      }
      decidir();
      // Lo que quedó tapado por el encabezado fijo ya no está a la vista.
    }, { rootMargin: "-60px 0px 0px 0px" });
    document.querySelectorAll("[data-cta], [data-planilla]").forEach((el) => obs.observe(el));

    // "click" y no "pointerdown": deslizar la página con el dedo sobre la planilla no es usarla.
    const usar = () => {
      usandoPlanilla = true;
      decidir();
    };
    planilla?.addEventListener("click", usar);
    planilla?.addEventListener("focusin", usar);
    return () => {
      obs.disconnect();
      planilla?.removeEventListener("click", usar);
      planilla?.removeEventListener("focusin", usar);
    };
  }, []);

  return (
    <aside
      aria-label="Precio y WhatsApp"
      inert={!visible}
      className={`lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-borde-2 bg-navaja px-4 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] transition-transform duration-200 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto max-w-xl flex items-center justify-between gap-4">
        <a href="#planes" className="min-h-12 flex flex-col justify-center leading-tight">
          <span className="text-xs text-humo">Desde</span>
          <span className="font-mono text-[15px] text-filo whitespace-nowrap">{usd(DESDE_MENSUAL)}/mes</span>
        </a>
        <LinkWhatsApp
          mensaje={`Hola Gonzalo, estuve mirando la web de CorteFlow y quiero verlo${sufijo}`}
          origen="barra_celu"
          className="inline-flex flex-1 max-w-[230px] items-center justify-center gap-2 h-12 rounded-xl btn-ign font-bold text-base"
        >
          <WhatsAppIcon size={18} />
          Quiero verlo
        </LinkWhatsApp>
      </div>
    </aside>
  );
}
