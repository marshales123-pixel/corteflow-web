import type { Metadata } from "next";
import { Sora, DM_Sans, JetBrains_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/constants";
import { TITULO, DESCRIPCION, DESCRIPCION_CORTA } from "@/lib/seo";
import Medicion from "@/components/Medicion";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  // 600 y 700 también: sin ellos el navegador engorda la 500 a la fuerza en botones y títulos chicos.
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500"],
  // Solo datos y precios: no compite con la primera pantalla.
  preload: false,
});

// La imagen para compartir (og:image y twitter:image) la ponen solos
// src/app/opengraph-image.tsx y twitter-image.tsx: no se declara a mano acá.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITULO,
    template: "%s | CorteFlow",
  },
  description: DESCRIPCION,
  authors: [{ name: "Gonzalo Guarnieri" }],
  creator: "CorteFlow",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: SITE_URL,
    siteName: "CorteFlow",
    title: TITULO,
    description: DESCRIPCION_CORTA,
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: DESCRIPCION_CORTA,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es-AR"
      className={`${sora.variable} ${dmSans.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[var(--navaja)] text-[var(--filo)]">
        {children}
        <Medicion />
      </body>
    </html>
  );
}
