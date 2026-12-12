import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ekiliot — Быстрые и чистые сайты для бизнеса и мастеров | Chișinău",
  description:
    "Создаю быстрые, эстетичные сайты-визитки, лендинги и онлайн-меню для бизнеса в Кишинёве. Запуск за 2–4 дня, RU/RO, идеально на телефоне.",
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} ${jetbrainsMono.variable} dark antialiased`}
    >
      <body className="min-h-screen bg-[#050505] text-[#EDEDED] font-sans selection:bg-white/20 selection:text-white">
        {children}
      </body>
    </html>
  );
}
