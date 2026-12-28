import Link from "next/link";
import Logo from "@/components/Logo";
import LinkWhatsApp from "@/components/LinkWhatsApp";
import { WhatsAppIcon } from "@/components/iconos";

const enlaces = [
  { href: "#asi-se-ve", texto: "Así se ve" },
  { href: "#funcionalidades", texto: "Qué hace" },
  { href: "#planes", texto: "Planes" },
  { href: "#preguntas", texto: "Preguntas" },
];

/** `base` = "/" fuera de la home, para que las anclas vuelvan a ella (con `Link`: no recarga y no se pierde la campaña). */
export default function Header({ sufijo = "", base = "" }: { sufijo?: string; base?: "" | "/" }) {
  const Enlace = base ? Link : "a";
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-borde bg-navaja">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded-lg focus:bg-filo focus:px-4 focus:py-2 focus:text-navaja">
        Saltar al contenido
      </a>
      <nav aria-label="Principal" className="mx-auto max-w-6xl flex items-center justify-between h-[60px] lg:h-[72px] px-4 sm:px-6 lg:px-0">
        <Enlace href={`${base}#inicio`} className="flex items-center gap-2.5 min-h-11" aria-label="CorteFlow, inicio">
          <Logo size={34} />
          <span className="text-filo font-bold text-xl tracking-tight" aria-hidden="true">
            Corte<span className="gradient-text">Flow</span>
          </span>
        </Enlace>
        <div className="flex items-center gap-1 lg:gap-2">
          {enlaces.map(({ href, texto }) => (
            <Enlace
              key={href}
              href={`${base}${href}`}
              className={`${href === "#planes" ? "inline-flex" : "hidden lg:inline-flex"} items-center h-11 px-3 text-[15px] text-humo hover:text-filo`}
            >
              {texto}
            </Enlace>
          ))}
          <LinkWhatsApp
            mensaje={`Hola Gonzalo, quiero ver cómo funciona CorteFlow${sufijo}`}
            origen="header"
            className="hidden lg:inline-flex items-center gap-2 h-11 ml-2 px-5 rounded-xl btn-ign text-[15px] font-bold"
          >
            <WhatsAppIcon size={16} />
            Quiero verlo
          </LinkWhatsApp>
        </div>
      </nav>
    </header>
  );
}
