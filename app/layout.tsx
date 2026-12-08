import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VEXORA AI — Seu estúdio de conteúdo",
  description: "Crie imagens, vídeos e anúncios para vender mais com inteligência artificial.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
