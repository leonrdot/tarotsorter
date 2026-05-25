import type { Metadata } from "next";
import { Cinzel, Crimson_Text } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

const crimsonText = Crimson_Text({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-crimson",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mystica — Leituras de Tarô",
  description:
    "Descubra o que as cartas revelam sobre seu passado, presente e futuro. Leituras de tarô com inteligência espiritual.",
  keywords: "tarô, tarot, leitura, cartas, misticismo, espiritualidade",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${cinzel.variable} ${crimsonText.variable} h-full`}>
      <body className="min-h-screen bg-[#0a0612]">{children}</body>
    </html>
  );
}
