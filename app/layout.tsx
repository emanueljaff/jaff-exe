import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "JAFF.EXE — Jaff Alves · Negócios. Tecnologia. Resultados.",
  description:
    "Portfólio de Jaff Alves. Transformo processos, vendas e atendimento em produtos digitais, automações e soluções que geram resultado.",
  keywords: [
    "Jaff Alves",
    "produtos digitais",
    "automação",
    "marketing digital",
    "e-commerce",
    "inteligência artificial",
    "Next.js",
  ],
  authors: [{ name: "Jaff Alves" }],
  openGraph: {
    title: "JAFF.EXE — Jaff Alves",
    description:
      "Negócios. Tecnologia. Resultados. Produtos digitais, automações e IA.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  themeColor: "#080c10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="relative min-h-screen bg-base font-sans antialiased">
        {/* Ambient technical grid, faded toward the bottom */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0 bg-grid mask-radial opacity-70"
        />
        {/* Soft accent glows */}
        <div
          aria-hidden
          className="pointer-events-none fixed -top-40 left-1/2 z-0 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-[0.18] blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(62,233,154,0.9) 0%, rgba(76,185,255,0.25) 45%, transparent 70%)",
          }}
        />
        {/* Grain */}
        <div aria-hidden className="noise-overlay" />

        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
