import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async rewrites() {
    return {
      // corteflow.com/?a=caja (o sueldos, turnos): la home con el título de ese anuncio, ya
      // armada en el build (src/app/v/[angulo], textos en src/lib/angulos.ts). La dirección no
      // cambia, los utm_* se conservan y cualquier otro valor de `a` muestra la home común.
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "query", key: "a", value: "(?<angulo>caja|sueldos|turnos)" }],
          destination: "/v/:angulo",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
