export default function EmBreve() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
      {/* Céu */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-verde-escuro via-verde to-[#3b4f2f]"
      />

      {/* Sol nascendo no horizonte */}
      <div aria-hidden className="absolute inset-x-0 bottom-[30%] h-0">
        <div className="sol absolute left-1/2 bottom-0 h-64 w-64 rounded-full bg-dourado/80 blur-[2px] shadow-[0_0_120px_40px_rgba(217,164,65,0.35)]" />
      </div>

      {/* Terra */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-b from-[#2a3d22] to-verde-escuro"
      />
      <div
        aria-hidden
        className="linha-horizonte absolute inset-x-0 bottom-[30%] h-px bg-dourado/70"
      />

      <div className="relative z-10 flex max-w-xl flex-col items-center gap-6 pb-[18vh]">
        <p
          className="surgir text-xs font-medium uppercase tracking-[0.35em] text-dourado"
          style={{ animationDelay: "0.8s" }}
        >
          Fazenda
        </p>
        <h1
          className="surgir font-serif text-5xl leading-tight sm:text-7xl"
          style={{ animationDelay: "1s" }}
        >
          Horizonte Largo
        </h1>
        <p
          className="surgir text-base text-areia/80 sm:text-lg"
          style={{ animationDelay: "1.3s" }}
        >
          Nosso site está sendo preparado. Em breve, por aqui.
        </p>
      </div>
    </main>
  );
}
