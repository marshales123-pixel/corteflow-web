import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { ANGULOS_IDS, type Angulo } from "@/lib/angulos";

// La home con el título de cada anuncio. Se llega por el rewrite de next.config.ts
// (`/?a=caja`), nunca con un link a /v/…: por eso no se indexa y su canónica es la home.
export const dynamicParams = false;
export const metadata: Metadata = {
  robots: { index: false, follow: true },
  alternates: { canonical: "/" },
};

export function generateStaticParams() {
  return ANGULOS_IDS.map((angulo) => ({ angulo }));
}

export default async function Pagina({ params }: { params: Promise<{ angulo: string }> }) {
  const { angulo } = await params;
  // dynamicParams = false: solo llegan los de generateStaticParams.
  return <Landing angulo={angulo as Angulo} />;
}
