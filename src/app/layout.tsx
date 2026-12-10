import type { Metadata } from "next";
import "@fontsource/lora/400.css";
import "@fontsource/lora/500.css";
import "@fontsource/lora/600.css";
import "@fontsource/lora/400-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.horizontelargo.com.br"),
  title: {
    default: "Fazenda Horizonte Largo",
    template: "%s · Fazenda Horizonte Largo",
  },
  description:
    "Fazenda Horizonte Largo — noz-pecã do nosso pomar. Site em construção.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
