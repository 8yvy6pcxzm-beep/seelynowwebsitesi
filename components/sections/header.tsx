"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GlowButton } from "@/components/motion/glow-button";
import { ThemeToggle } from "@/components/motion/theme-toggle";
import { openCalendlyPopup } from "@/lib/calendly";
import { cn } from "@/lib/utils";

type NavLink = { label: string; href: string };

const NAV_LINKS: NavLink[] = [
  { label: "Neler Yapıyoruz", href: "/#services" },
  { label: "Nasıl Çalışırız", href: "/#process" },
  { label: "İletişim", href: "/#contact" },
];

type HeaderProps = {
  /** Logonun yanındaki ad; ör. SeelyRun sayfasında "SeelyRun". */
  brand?: string;
  /** Adın altındaki küçük imza; ör. "by seelynow". */
  brandNote?: string;
  navLinks?: NavLink[];
  homeHref?: string;
};

/** Sabit, cam efektli üst navigasyon — scroll'da hafifçe koyulaşır/belirginleşir.
 * Varsayılanlar seelynow.com içindir; ürün siteleri kendi ad/linklerini verir. */
export function Header({ brand = "seelynow", brandNote, navLinks = NAV_LINKS, homeHref = "#" }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        scrolled ? "border-b border-ink/10 bg-surface/40 backdrop-blur-xl" : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-4 sm:px-6">
        <a
          href={homeHref}
          className="flex shrink-0 items-center gap-2 rounded-full bg-surface/60 py-1.5 pl-1.5 pr-3 backdrop-blur-md"
        >
          <img src="/logo/mark.svg" alt="" aria-hidden="true" className="h-6 w-6" />
          <span className="text-base font-extrabold tracking-tight text-ink">{brand}</span>
          {brandNote && <span className="hidden text-xs font-medium text-ink/50 sm:inline">{brandNote}</span>}
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <GlowButton
            type="button"
            variant="primary"
            onClick={openCalendlyPopup}
            className="whitespace-nowrap px-3 py-2 text-xs sm:px-5 sm:py-2.5"
          >
            <span className="sm:hidden">Görüşme</span>
            <span className="hidden sm:inline">Ücretsiz Görüşme</span>
          </GlowButton>
        </div>
      </div>
    </motion.header>
  );
}
