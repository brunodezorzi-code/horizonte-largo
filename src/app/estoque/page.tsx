import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Estoque",
  robots: { index: false, follow: false },
};

// Área restrita. O login (Supabase) entra aqui na próxima etapa.
export default function Estoque() {
  return (
    <main className="flex flex-1 items-center justify-center bg-areia px-6 py-24 text-verde-escuro">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm ring-1 ring-black/5">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-dourado">
          Área restrita
        </p>
        <h1 className="mt-2 font-serif text-3xl">Estoque</h1>
        <p className="mt-4 text-sm text-verde-escuro/70">
          O sistema de estoque está em configuração. O acesso com login será
          liberado em breve.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block text-sm font-medium text-verde underline-offset-4 hover:underline"
        >
          ← Voltar ao site
        </Link>
      </div>
    </main>
  );
}
