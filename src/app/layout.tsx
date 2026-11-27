import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.titiltei.com.br"),
  title: "🤡 Titiltei 🤡",
  description:
    "Guia do Shaco por Titiltei, Rank 1 Challenger BR — matchups, builds, coaching e análise de partida.",
  openGraph: {
    title: "🤡 Titiltei 🤡",
    description: "Suba de elo com Shaco.",
    siteName: "Titiltei",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="h-full">
      <body className="font-[Arial,Helvetica,sans-serif] min-h-full flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
