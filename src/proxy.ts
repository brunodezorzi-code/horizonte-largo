import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Domínio canônico.
 *
 * Só é ativado quando a variável de ambiente DOMINIO_PRINCIPAL está definida
 * na Vercel (ex.: "horizontelargo.com.br"). Enquanto o DNS não estiver pronto,
 * deixe-a em branco, senão o endereço .vercel.app redirecionaria para um
 * domínio que ainda não responde.
 *
 * Com a variável definida:
 * - www.horizontelargo.com.br → horizontelargo.com.br
 * - *.vercel.app (apenas deploy de produção) → horizontelargo.com.br
 * Previews (links de teste) continuam acessíveis no .vercel.app.
 */
export function proxy(request: NextRequest) {
  const principal = process.env.DOMINIO_PRINCIPAL?.trim().toLowerCase();
  if (!principal) return NextResponse.next();

  const host = (request.headers.get("host") ?? "").toLowerCase().split(":")[0];
  if (host === principal) return NextResponse.next();

  const ehWww = host === `www.${principal}`;
  const ehVercelProducao =
    process.env.VERCEL_ENV === "production" && host.endsWith(".vercel.app");

  if (ehWww || ehVercelProducao) {
    const destino = new URL(
      request.nextUrl.pathname + request.nextUrl.search,
      `https://${principal}`,
    );
    return NextResponse.redirect(destino, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
