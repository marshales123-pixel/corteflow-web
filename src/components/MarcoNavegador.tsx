import type { ReactNode } from "react";

/** Marco de ventana de navegador para capturas de compu (16:10). */
export default function MarcoNavegador({ children, direccion, className = "" }: { children: ReactNode; direccion: string; className?: string }) {
  return (
    <div className={`rounded-2xl border border-borde-2 bg-grafito overflow-hidden ${className}`}>
      <div className="flex items-center gap-2 px-4 h-10 border-b border-borde" aria-hidden="true">
        <span className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-borde-2" />
          <span className="w-2.5 h-2.5 rounded-full bg-borde-2" />
          <span className="w-2.5 h-2.5 rounded-full bg-borde-2" />
        </span>
        <span className="flex-1 bg-grafito-2 rounded-md px-3 py-1 text-xs text-humo truncate">{direccion}</span>
      </div>
      <div className="relative aspect-[16/10]">{children}</div>
    </div>
  );
}
