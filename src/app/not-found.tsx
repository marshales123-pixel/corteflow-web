import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata: Metadata = { title: "Página no encontrada", robots: { index: false } };

export default function NoEncontrada() {
  return (
    <>
      <Header base="/" />
      <main id="contenido" className="mx-auto w-full max-w-3xl px-4 sm:px-6 pt-32 pb-24 min-h-[70vh]">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-filo">Esta página no existe.</h1>
        <p className="mt-4 text-humo text-lg leading-relaxed">
          Puede que el link esté mal escrito o que la hayamos movido.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center h-14 px-7 rounded-xl btn-ign font-bold text-lg"
        >
          Ir al inicio
        </Link>
      </main>
      <Footer base="/" />
    </>
  );
}
