import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GET UP! - Imersão Transformacional | 14-15 Março 2026",
  description: "Uma imersão profunda em transformação pessoal. Não é um treinamento motivacional. É um processo de consciência, libertação e transformação interna. Com Rogério Dias.",
  keywords: ["transformação pessoal", "imersão", "desenvolvimento pessoal", "Rogério Dias", "consciência", "libertação", "autoconhecimento", "GET UP", "São Bernardo do Campo"],
  authors: [{ name: "GET UP! Imersão Transformacional" }],
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "GET UP! - Imersão Transformacional",
    description: "O primeiro passo para uma grande mudança é a decisão. 14-15 Março 2026 - Espaço Muvita, São Bernardo do Campo",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "GET UP! - Imersão Transformacional",
    description: "O primeiro passo para uma grande mudança é a decisão. 14-15 Março 2026",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
