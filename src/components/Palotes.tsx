/** Inclinación de cada palote. Fija, sin azar: el servidor y el navegador tienen que dibujar lo mismo. */
const PULSO = [
  [1.2, -0.6], [-0.7, 0.9], [0.5, 0.4], [-1.1, -0.3], [0, 0],
  [0.8, 0.7], [-0.4, -0.9], [1.3, 0.2], [-0.9, 0.5], [0, 0],
] as const;
const r = (n: number) => Math.round(n * 10) / 10;

/**
 * Palotes a birome: cada quinto cruza a los cuatro anteriores. Dibujo de 28 px de alto; si no entra
 * en su casilla, se achica entero. Es decorativo: la cantidad va en texto al lado.
 */
export default function Palotes({
  cantidad,
  semilla = 0,
  circulo,
  nuevo = false,
  className = "h-7",
}: {
  cantidad: number;
  /** Cambia la inclinación, para que dos casillas con lo mismo no salgan calcadas. */
  semilla?: number;
  /** "falta": un palote punteado, encerrado, después del último. "ultimo": encierra el último. */
  circulo?: "falta" | "ultimo";
  /** Traza el último palote. */
  nuevo?: boolean;
  className?: string;
}) {
  const trazos: string[] = [];
  let x = 5;
  for (let i = 0; i < cantidad; i++) {
    if (i % 5 === 4) {
      trazos.push(`M${x - 41} 21L${x - 3} 7`);
      x += 5;
    } else {
      const [a, b] = PULSO[((i + semilla) % 4) + (i > 4 ? 5 : 0)];
      trazos.push(`M${r(x + a)} ${r(3 + b)}L${r(x - a)} ${r(25 - b)}`);
      x += 9;
    }
  }
  const centro = circulo === "falta" ? x + 6 : x - 9;
  if (circulo === "falta") x += 17;
  if (circulo === "ultimo") x += 4;
  const ancho = Math.max(x + 2, 14);

  return (
    <svg
      viewBox={`0 0 ${ancho} 28`}
      className={`block w-auto max-w-full overflow-visible fill-none stroke-birome stroke-[2.5] [stroke-linecap:round] ${className}`}
      aria-hidden="true"
    >
      {trazos.map((d, i) => (
        <path key={i} d={d} className={nuevo && i === cantidad - 1 ? "animate-trazo [stroke-dasharray:44]" : undefined} />
      ))}
      {circulo === "falta" && (
        <path d={`M${r(centro + 0.8)} 5L${r(centro - 0.6)} 23`} className="stroke-[#8fa2cf] stroke-2 [stroke-dasharray:1_4.5]" />
      )}
      {circulo && (
        <ellipse
          cx={centro}
          cy="14"
          rx="10"
          ry={circulo === "falta" ? 15.5 : 16.5}
          transform={`rotate(10 ${centro} 14)`}
          className="stroke-correccion stroke-2"
        />
      )}
    </svg>
  );
}
