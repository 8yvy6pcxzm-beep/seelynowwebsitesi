import type { Metadata } from "next";
import { Suspense } from "react";
import { SeelyRunHero } from "@/components/seelyrun/hero";
import { Problem, Modules, HowItWorks, Partner, Pilot, Faq } from "@/components/seelyrun/sections";
import { Contact } from "@/components/sections/contact";

const URL = "https://seelyrun.seelynow.com";
const TITLE = "SeelyRun — E-ticaret için Rakip İstihbaratı ve Reklam Desteği";
const DESCRIPTION =
  "Rakiplerinizin uzun süredir yayında tuttuğu reklamları, fiyat ve stok hareketlerini 7/24 izleyin. Mevcut ajansınızın yanında çalışan rakip istihbaratı ve isteğe bağlı reklam desteği. 14 gün ücretsiz pilot.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    siteName: "SeelyRun by seelynow",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/assets/og-image.jpg"],
  },
};

export default function SeelyRunPage() {
  return (
    <main className="min-h-screen bg-surface">
      <SeelyRunHero />
      <Problem />
      <Modules />
      <HowItWorks />
      <Partner />
      <Pilot />
      <Faq />
      <Suspense fallback={null}>
        <Contact defaultMessage={"Merhaba, SeelyRun ücretsiz pilot / örnek rapor hakkında bilgi almak istiyorum.\n\nMarkamız: \nWeb sitemiz: \n"} />
      </Suspense>
    </main>
  );
}
