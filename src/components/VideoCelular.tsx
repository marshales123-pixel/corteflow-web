"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Video corto del sistema real, mudo y en loop, con su botón de pausar/reproducir.
 *
 * - No baja nada hasta que entra en pantalla (preload="none" + IntersectionObserver):
 *   no compite con la carga de arriba de todo ni con el LCP.
 * - Al entrar en pantalla se reproduce solo (autoplay muted playsinline); al salir se pausa.
 * - Si lo pausan a mano, queda pausado aunque salga y vuelva a entrar.
 * - Con "reducir movimiento" activado no arranca: queda quieto en el póster hasta que lo toquen.
 */
export default function VideoCelular({
  src,
  titulo,
  label,
}: {
  /** Ruta sin extensión: se sirve .mp4 (H.264) o .webm (VP9), lo que el navegador soporte. */
  src: string;
  /** Nombre corto, para el botón. */
  titulo: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const pausadoAMano = useRef(false);
  const [andando, setAndando] = useState(false);

  function reproducir() {
    const video = ref.current;
    if (!video) return;
    if (!video.getAttribute("src")) {
      const mp4 = video.canPlayType('video/mp4; codecs="avc1.640028"') !== "";
      video.src = `${src}.${mp4 ? "mp4" : "webm"}`;
    }
    video.play().catch(() => {
      // Si el navegador no deja reproducir, queda el póster.
    });
  }

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (quieto.matches || typeof IntersectionObserver === "undefined") return;

    const obs = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) video.pause();
        else if (!pausadoAMano.current) reproducir();
      },
      { rootMargin: "200px 0px", threshold: 0.25 },
    );
    obs.observe(video);
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reproducir() solo depende de src
  }, [src]);

  function alternar() {
    pausadoAMano.current = andando;
    if (andando) ref.current?.pause();
    else reproducir();
  }

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setAndando(true)}
        onPause={() => setAndando(false)}
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
      {/* Va sobre el "Salir" de la barra de la grabación: no tapa nada de la reserva. */}
      <button
        type="button"
        onClick={alternar}
        aria-label={`${andando ? "Pausar" : "Reproducir"} el video: ${titulo}`}
        className="solo-js group absolute right-0 top-0 size-11 cursor-pointer touch-manipulation outline-transparent!"
      >
        {/* El foco se marca con el fondo: un borde quedaría cortado por la esquina redonda del celular. */}
        <span className="absolute inset-x-0 top-0 flex h-[27px] items-center justify-center bg-black text-humo group-hover:text-filo group-focus-visible:bg-flama group-focus-visible:text-navaja">
          <svg viewBox="0 0 12 12" className="size-3 fill-current" aria-hidden="true">
            {andando ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2 .8l9 5.2-9 5.2z" />}
          </svg>
        </span>
      </button>
    </>
  );
}
