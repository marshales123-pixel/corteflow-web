import type { ReactNode } from "react";

/** Encabezado común de sección: etiqueta, título y bajada. Alineado a la izquierda. */
export default function TituloSeccion({
  etiqueta,
  titulo,
  bajada,
  nivel: H = "h2",
  papel = false,
  margen = "mb-6 sm:mb-8 lg:mb-12",
}: {
  etiqueta?: string;
  titulo: string;
  bajada?: ReactNode;
  nivel?: "h2" | "h3";
  /** Para las secciones con fondo de papel: letra oscura. */
  papel?: boolean;
  /** Margen de abajo. */
  margen?: string;
}) {
  return (
    <div className={`max-w-3xl ${margen}`}>
      {etiqueta && <p className="eyebrow mb-3">{etiqueta}</p>}
      <H
        className={`font-extrabold text-balance leading-[1.12] ${
          papel ? "text-navaja tracking-[-0.01em] lg:tracking-[-0.02em]" : "text-filo"
        } ${H === "h2" ? "text-[28px] sm:text-4xl lg:text-5xl" : "text-[22px] sm:text-2xl lg:text-4xl"}`}
      >
        {titulo}
      </H>
      {bajada && (
        <p className={`${H === "h2" ? "mt-3 sm:text-lg" : "mt-2 lg:text-lg"} text-base leading-relaxed ${papel ? "text-tinta" : "text-humo"}`}>
          {bajada}
        </p>
      )}
    </div>
  );
}
