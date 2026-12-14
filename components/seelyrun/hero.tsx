"use client";

import { motion } from "framer-motion";
import { Clock3, Handshake, ShieldCheck, Trophy, PackageX, Tag } from "lucide-react";
import { AmbientCanvas } from "@/components/motion/ambient-canvas";
import { GlowButton } from "@/components/motion/glow-button";
import { openCalendlyPopup } from "@/lib/calendly";

const TRUST_ROW = [
  { icon: Clock3, label: "7/24 çalışan izleme" },
  { icon: Handshake, label: "Ajansınızın yanında, yerine değil" },
  { icon: ShieldCheck, label: "Sadece işe yarıyorsa devam" },
];

// Rapordan nasıl bir çıktı geldiğini anlatan temsili satırlar — gerçek müşteri
// verisi değildir; kart üzerinde "Örnek görünüm" diye açıkça işaretlenir.
const SAMPLE_ROWS = [
  {
    icon: Trophy,
    tone: "#8B5CF6",
    title: "Kazanan reklam · Rakip A",
    detail: "47 gündür yayında — kanca: “Lazer yaptırmadan leke görünümü…”",
  },
  {
    icon: PackageX,
    tone: "#FF6A2B",
    title: "Stok uyarısı · Rakip B",
    detail: "En çok satan C vitamini serumu tükendi",
  },
  {
    icon: Tag,
    tone: "#06B6D4",
    title: "Fiyat hareketi · Rakip C",
    detail: "Sepette %20 indirim kampanyası başladı",
  },
];

function SampleReport() {
  return (
    <motion.figure
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="glass w-full max-w-md rounded-xl2 border border-ink/10 p-6 backdrop-blur-xl"
    >
      <div className="mb-5 flex items-center justify-between gap-3 border-b border-ink/10 pb-4">
        <span className="text-sm font-bold text-ink">Haftalık Rakip Raporu</span>
        <span className="rounded-full border border-ink/15 bg-ink/5 px-3 py-1 text-xs font-medium text-ink/60">
          Örnek görünüm
        </span>
      </div>
      <ul className="space-y-3">
        {SAMPLE_ROWS.map((row) => {
          const Icon = row.icon;
          return (
            <li key={row.title} className="glass-dark flex items-start gap-3 rounded-xl border border-ink/10 px-4 py-3">
              <Icon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: row.tone }} aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-ink">{row.title}</p>
                <p className="mt-0.5 text-xs text-ink-soft">{row.detail}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <figcaption className="mt-4 text-xs text-ink/50">
        Temsili örnektir; gerçek rapor sizin rakiplerinizle hazırlanır.
      </figcaption>
    </motion.figure>
  );
}

/** SeelyRun giriş bölümü — ana sitenin hero'suyla aynı dil (parçacık zemin,
 * gradyan başlık), sağda temsili haftalık rapor kartı. */
export function SeelyRunHero() {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="absolute inset-0">
        <AmbientCanvas />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(55% 45% at 12% 18%, color-mix(in oklch, #ff6a2b 26%, transparent) 0%, transparent 70%), " +
            "radial-gradient(50% 40% at 88% 78%, color-mix(in oklch, #8b5cf6 26%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-6xl flex-col items-center gap-14 px-6 py-20 md:flex-row md:justify-between">
        <div className="max-w-xl space-y-7 text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-ink/5 px-3 py-1 text-xs font-semibold tracking-wide text-ink/60">
            SeelyRun · E-ticaret için rakip istihbaratı
          </span>
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Rakiplerinizi 7/24 izleyin,{" "}
            <span className="bg-gradient-to-r from-[#FF6A2B] via-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
              kazanan reklamlarla öne geçin
            </span>
          </h1>
          <p className="max-w-md text-base text-ink-soft lg:text-lg">
            Rakiplerinizin uzun süredir yayında tuttuğu reklamları, fiyat ve stok hareketlerini sizin yerinize
            takip ediyoruz. İsterseniz bu veriyle reklamlarınızı da birlikte yürütüyoruz.
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <GlowButton href="#contact" variant="primary">
              Ücretsiz Örnek Rapor İste
            </GlowButton>
            <GlowButton type="button" variant="glass" onClick={openCalendlyPopup}>
              Görüşme Ayarla
            </GlowButton>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 md:justify-start">
            {TRUST_ROW.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label} className="flex items-center gap-1.5 text-xs font-medium text-ink/60">
                  <Icon className="h-3.5 w-3.5 text-[#FF6A2B]" aria-hidden="true" />
                  {item.label}
                </li>
              );
            })}
          </ul>
        </div>

        <SampleReport />
      </div>
    </section>
  );
}
