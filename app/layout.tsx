import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { siteMetadata } from "@/lib/seo";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${plusJakartaSans.variable} ${jetBrainsMono.variable}`}>
      <body className="font-sans antialiased">
        {/* Tema flaşını (FOUC) önleyen engelleyici script — paint'ten önce
           localStorage tercihini <html data-theme>'e uygular. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />

        {/* Header/Footer her site için kendi layout'unda: app/(site)/layout.tsx
           (seelynow.com) ve app/seelyrun/layout.tsx (seelyrun.seelynow.com). */}
        {children}

        {/* Calendly popup widget — Hero'daki "Keşif Görüşmesi" CTA'sı sayfadan
           ayrılmadan (yeni sekme yerine overlay popup) buluşma ayarlar. */}
        <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />
        <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />

        {/* Seely AI yardım kutucuğu — artık bu sitenin kendi /api/site-assistant
           route'una konuşuyor (kendi ANTHROPIC_API_KEY'i), SeelyDeal'a bağımlı
           değil. widget.js yerel: sayfa yüklenmesini bloklamaması için
           lazyOnload ile (bkz. SURECT-KAYDI.md). data-theme="dark": widget.js'teki
           site-bazlı tema desteği — bu site koyu/neon (mor/siyan) görünür. */}
        <Script src="/widget.js" data-theme="dark" strategy="lazyOnload" />
      </body>
    </html>
  );
}
