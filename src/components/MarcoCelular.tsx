import type { ReactNode } from "react";

/** Marco de celular para mostrar pantallas reales del sistema (fotos o videos). */
export default function MarcoCelular({
  children,
  className = "",
  cortado = false,
}: {
  children: ReactNode;
  className?: string;
  /** Sin la parte de abajo: tapa solo el fondo vacío y la firma del pie. */
  cortado?: boolean;
}) {
  return (
    <div
      className={`relative border-borde-2 bg-grafito ${
        cortado
          ? "rounded-t-[2.25rem] border border-b-0 p-2 pb-0"
          : "rounded-[2.25rem] border p-2 shadow-[0_30px_80px_-30px_var(--glow)]"
      } ${className}`}
    >
      <div
        className={`relative overflow-hidden bg-navaja ${
          cortado ? "rounded-t-[1.75rem] aspect-[540/980]" : "rounded-[1.75rem] aspect-[540/1168]"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
