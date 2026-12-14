import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/footer";
import { SITE_URL } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Modüller", href: "#modules" },
  { label: "Nasıl Çalışır", href: "#how" },
  { label: "SSS", href: "#faq" },
];

const FOOTER_LINKS = [
  { label: "Modüller", href: "#modules" },
  { label: "Ücretsiz Pilot", href: "#pilot" },
  { label: "İletişim", href: "#contact" },
  { label: "seelynow.com", href: SITE_URL },
];

/** seelyrun.seelynow.com — SeelyRun ürün sayfasının üst menüsü ve alt bilgisi. */
export default function SeelyRunLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header brand="SeelyRun" brandNote="by seelynow" navLinks={NAV_LINKS} homeHref="#" />
      {children}
      <Footer
        brand="SeelyRun"
        description="E-ticaret markaları için rakip istihbaratı ve veri odaklı reklam desteği. Bir seelynow ürünü."
        linksTitle="SeelyRun"
        links={FOOTER_LINKS}
      />
    </>
  );
}
