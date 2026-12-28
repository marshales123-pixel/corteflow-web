import LinkWhatsApp from "@/components/LinkWhatsApp";
import { WhatsAppIcon } from "@/components/iconos";

/** El único botón grande entre el hero y los planes: cierra "Así se ve". */
export default function CtaMedio({ sufijo }: { sufijo: string }) {
  return (
    <div
      data-cta
      className="mt-12 lg:mt-20 rounded-2xl border border-borde-2 bg-grafito p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
    >
      <p className="text-filo font-bold text-xl leading-snug text-balance">Te lo muestra Gonzalo, el que lo hizo.</p>
      <LinkWhatsApp
        mensaje={`Hola Gonzalo, vi las pantallas de CorteFlow y quiero verlo con mi barbería${sufijo}`}
        origen="asi_se_ve"
        className="inline-flex items-center justify-center gap-2 h-14 px-6 rounded-xl btn-ign font-bold text-[17px] whitespace-nowrap"
      >
        <WhatsAppIcon size={20} />
        Quiero verlo con mi barbería
      </LinkWhatsApp>
    </div>
  );
}
