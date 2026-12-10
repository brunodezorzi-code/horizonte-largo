/* eslint-disable @next/next/no-img-element */

// Onda da embalagem: verde em cima, filete dourado, kraft embaixo.
// O desenho se repete duas vezes para deslizar sem emenda.
const ONDA =
  "M0,40 C120,10 240,10 360,30 C480,50 600,58 720,40 C840,22 960,10 1080,30 C1200,50 1320,58 1440,40";

function Onda() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-28 overflow-hidden">
      <div className="onda-movel flex h-full w-[200%]">
        {[0, 1].map((i) => (
          <svg
            key={i}
            viewBox="0 0 1440 112"
            preserveAspectRatio="none"
            className="h-full w-1/2"
          >
            <path d={`${ONDA} L1440,112 L0,112 Z`} fill="var(--kraft)" />
            <path d={ONDA} fill="none" stroke="var(--dourado)" strokeWidth="3" />
          </svg>
        ))}
      </div>
    </div>
  );
}

export default function EmBreve() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 pb-40 pt-16 text-center">
      <img
        src="/marca/logo-negativo.svg"
        alt="Fazenda Horizonte Largo"
        width={748}
        height={660}
        className="surgir h-auto w-[min(72vw,380px)]"
      />

      <p
        className="surgir mt-10 text-xs font-medium uppercase tracking-[0.35em] text-dourado"
        style={{ animationDelay: "0.5s" }}
      >
        Noz-pecã · Queijo
      </p>
      <p
        className="surgir mt-4 max-w-md text-lg italic text-creme/85"
        style={{ animationDelay: "0.8s" }}
      >
        Nosso site está sendo preparado. Em breve, por aqui.
      </p>

      <Onda />
    </main>
  );
}
