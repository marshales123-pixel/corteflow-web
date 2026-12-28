import Link from "next/link";
import { INSTAGRAM_URL, BULLDOG_URL } from "@/lib/constants";
import Logo from "@/components/Logo";
import LinkMedido from "@/components/LinkMedido";
import LinkWhatsApp from "@/components/LinkWhatsApp";

/** `base` = "/" fuera de la home, para que las anclas vuelvan a ella. */
export default function Footer({ sufijo = "", base = "" }: { sufijo?: string; base?: "" | "/" }) {
  const Enlace = base ? Link : "a";
  return (
      <footer className="relative px-4 sm:px-6 pb-28 lg:pb-12 text-center">
        <div className="h-px bg-linear-to-r from-transparent via-borde-2 to-transparent mb-6" aria-hidden="true" />
        <div className="flex items-center justify-center gap-2 mb-4">
          <Logo size={22} />
          <span className="text-humo text-sm font-semibold">
            Corte<span className="text-flama">Flow</span>
          </span>
        </div>
        <nav aria-label="Enlaces del pie" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-0 mb-3 text-sm">
          <LinkWhatsApp
            mensaje={`Hola Gonzalo, te escribo desde el pie de la web de CorteFlow${sufijo}`}
            origen="pie"
            className="text-humo hover:text-filo inline-flex items-center min-h-11"
          >
            WhatsApp
          </LinkWhatsApp>
          <LinkMedido href={INSTAGRAM_URL} evento="click_instagram" origen="pie" className="text-humo hover:text-filo inline-flex items-center min-h-11">
            Instagram
          </LinkMedido>
          <a href={BULLDOG_URL} target="_blank" rel="noopener noreferrer" className="text-humo hover:text-filo inline-flex items-center min-h-11">
            Ver The Bulldog
          </a>
          <Enlace href={`${base}#preguntas`} className="text-humo hover:text-filo inline-flex items-center min-h-11">
            Preguntas frecuentes
          </Enlace>
          <Link href="/privacidad" prefetch={false} className="text-humo hover:text-filo inline-flex items-center min-h-11">
            Privacidad
          </Link>
        </nav>
        <p className="text-humo text-xs">
          © {new Date().getFullYear()} CorteFlow · Sistema de gestión para barberías · Buenos Aires, Argentina
        </p>
      </footer>
  );
}
