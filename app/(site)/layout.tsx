import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/footer";

/** seelynow.com sayfaları (ana sayfa + yasal sayfalar) için üst menü ve alt bilgi. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
