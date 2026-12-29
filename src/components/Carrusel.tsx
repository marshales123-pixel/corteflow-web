"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Lista que en el celu se desliza de costado y en pantallas grandes se ve entera.
 * Solo recibe el foco de Tab (para moverla con las flechas) mientras haya algo para deslizar.
 */
export default function Carrusel({
  como: Lista = "ul",
  id,
  etiqueta,
  className,
  children,
}: {
  como?: "ul" | "ol";
  id?: string;
  etiqueta: string;
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLUListElement & HTMLOListElement>(null);
  const [desliza, setDesliza] = useState(true);

  useEffect(() => {
    const lista = ref.current;
    if (!lista || typeof ResizeObserver === "undefined") return;
    const obs = new ResizeObserver(() => setDesliza(lista.scrollWidth > lista.clientWidth + 1));
    obs.observe(lista);
    return () => obs.disconnect();
  }, []);

  return (
    <Lista ref={ref} id={id} tabIndex={desliza ? 0 : undefined} aria-label={etiqueta} className={`carrusel ${className}`}>
      {children}
    </Lista>
  );
}
