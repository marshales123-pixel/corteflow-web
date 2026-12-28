import type { ReactNode } from "react";

/** Encabezado común de sección: etiqueta, título y bajada. Alineado a la izquierda. */
export default function TituloSeccion({
  etiqueta,
  titulo,
  bajada,
  nivel: H = "h2",
}: {
  etiqueta?: string;
  titulo: string;
  bajada?: ReactNode;
  nivel?: "h2" | "h3";
}) {
  return (
    <div className="mb-6 sm:mb-8 lg:mb-12 max-w-3xl">
      {etiqueta && <p className="eyebrow mb-3">{etiqueta}</p>}
      <H
        className={`font-extrabold text-filo text-balance leading-[1.12] ${
          H === "h2" ? "text-[28px] sm:text-4xl lg:text-5xl" : "text-2xl sm:text-3xl lg:text-4xl"
        }`}
      >
        {titulo}
      </H>
      {bajada && <p className="mt-3 text-humo text-base sm:text-lg leading-relaxed">{bajada}</p>}
    </div>
  );
}
