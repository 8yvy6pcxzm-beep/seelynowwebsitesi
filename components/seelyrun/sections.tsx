import { Trophy, BellRing, MessageSquareQuote, Megaphone, Check, ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

/* ---------- Ortak başlık ---------- */

function SectionHeading({ eyebrow, title, text, color }: { eyebrow: string; title: string; text?: string; color: string }) {
  return (
    <ScrollReveal>
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-wide" style={{ color }}>
          {eyebrow}
        </span>
        <h2 className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">{title}</h2>
        {text && <p className="mt-3 text-base text-ink-soft lg:text-lg">{text}</p>}
      </div>
    </ScrollReveal>
  );
}

/* ---------- Sorun ---------- */

const PROBLEMS = [
  {
    title: "Düzensiz bakılıyor",
    text: "Reklam Kütüphanesi'ne genelde kampanya öncesi birkaç dakika göz atılır; sonra unutulur.",
  },
  {
    title: "Kayıt tutulmuyor",
    text: "Hangi rakibin hangi reklamı ne zaman açtığı, hangisinin haftalardır kapanmadığı bilinmez.",
  },
  {
    title: "2–3 rakiple sınırlı kalıyor",
    text: "Onlarca rakibi ve yüzlerce reklamı elle takip etmek mümkün değil; yeni çıkan markalar gözden kaçar.",
  },
];

export function Problem() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24" aria-labelledby="problem-title">
      <ScrollReveal>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-[#FF6A2B]">Sorun</span>
          <h2 id="problem-title" className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">
            Rakibin reklamına bakmak, rakibi izlemek değildir
          </h2>
        </div>
      </ScrollReveal>
      <div className="grid gap-5 md:grid-cols-3">
        {PROBLEMS.map((item, i) => (
          <ScrollReveal key={item.title} delay={i * 0.08}>
            <div className="glass h-full rounded-xl2 border border-ink/10 p-7">
              <h3 className="text-base font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.text}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Modüller ---------- */

const MODULES = [
  {
    icon: Trophy,
    color: "#8B5CF6",
    title: "Kazanan Reklam & Kanca Analizi",
    text: "Rakiplerin 30 günden uzun süredir yayında tuttuğu reklamları ve dikkat çeken giriş cümlelerini (kanca) her hafta raporlarız.",
    points: ["Uzun süre yayında kalan reklamlar", "Öne çıkan kancalar ve teklifler", "Görsel / video formatı"],
  },
  {
    icon: BellRing,
    color: "#FF6A2B",
    title: "Fiyat, Kampanya & Stok Uyarıları",
    text: "Rakip ürünlerdeki fiyat düşüşleri, yeni kampanyalar ve stok tükenmeleri olduğunda size haber veririz.",
    points: ["Her gün otomatik kontrol", "Sadece önemli değişiklikte uyarı", "Reklam bütçesi için fırsat anları"],
  },
  {
    icon: MessageSquareQuote,
    color: "#06B6D4",
    title: "Müşteri Yorum Özeti",
    text: "Rakip ürünlere yapılan yorumlardaki şikâyet ve beklentileri özetleyip yeni reklam açılarına dönüştürürüz.",
    points: ["En sık şikâyet edilen noktalar", "En çok övülen özellikler", "Reklam metni için fikirler"],
  },
  {
    icon: Megaphone,
    color: "#8B5CF6",
    title: "İsteğe Bağlı Reklam Desteği",
    text: "Veriyi kim uygulayacak? İsterseniz yeni reklam kurgusu, test akışı ve kampanya yürütmede de yanınızdayız.",
    points: ["Veriye dayalı reklam kurgusu", "Test planı", "Kampanya yürütme desteği"],
  },
];

export function Modules() {
  return (
    <section id="modules" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <SectionHeading
        eyebrow="Modüller"
        title="Pazarı izleyen, reklama dönüştüren dört parça"
        text="İhtiyacınız olanla başlayın; hepsini birlikte de kullanabilirsiniz."
        color="#8B5CF6"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {MODULES.map((m, i) => {
          const Icon = m.icon;
          return (
            <ScrollReveal key={m.title} delay={i * 0.08}>
              <article className="glass h-full rounded-xl2 border border-ink/10 p-7">
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-ink/10 bg-ink/5"
                  style={{ color: m.color }}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-ink">{m.title}</h3>
                <p className="mt-1.5 text-sm text-ink-soft">{m.text}</p>
                <ul className="mt-4 space-y-1.5">
                  {m.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-xs text-ink/70">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: m.color }} aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- Nasıl çalışır ---------- */

const STEPS = [
  {
    title: "Rakipleri birlikte belirleriz",
    text: "Sizin bildiğiniz rakiplere, aynı kitleye reklam veren ama henüz fark etmediğiniz markaları da ekleriz.",
  },
  {
    title: "İzleme sistemini kurarız",
    text: "Reklam, fiyat, stok ve yorum takibini sizin rakiplerinize göre ayarlarız. Reklam hesabınıza erişim gerekmez.",
  },
  {
    title: "Rapor ve uyarılar akmaya başlar",
    text: "Haftalık özet ve anlık uyarılar ekibinizin kullandığı kanala gelir: e-posta, Slack, Telegram ya da ortak tablo.",
  },
  {
    title: "İsterseniz birlikte uygularız",
    text: "Veriyi ekibiniz veya ajansınız kullanır; dilerseniz reklam kurgusunu ve testleri birlikte yürütürüz.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <SectionHeading eyebrow="Nasıl Çalışır" title="Bir kez kurulur, sürekli çalışır" color="#06B6D4" />
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <ScrollReveal key={step.title} delay={i * 0.08}>
            <li className="glass h-full rounded-xl2 border border-ink/10 p-7">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-ink/10 bg-ink/5 font-extrabold text-magic-cyan">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-base font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.text}</p>
            </li>
          </ScrollReveal>
        ))}
      </ol>
    </section>
  );
}

/* ---------- Ajansınızla birlikte ---------- */

const ROLES = [
  {
    who: "Ajansınız / reklam ekibiniz",
    color: "#8B5CF6",
    items: ["Reklam hesabını yönetir", "Bütçeyi ve teklifleri optimize eder", "Kreatifleri üretir"],
  },
  {
    who: "SeelyRun",
    color: "#FF6A2B",
    items: [
      "Rakiplerin hamlelerini sürekli izler",
      "Kazanan reklamları ve fiyat değişimlerini raporlar",
      "Ekibinize hazır test fikirleri getirir",
    ],
  },
];

export function Partner() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24" aria-labelledby="partner-title">
      <ScrollReveal>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-[#FF6A2B]">Ajansınızla Birlikte</span>
          <h2 id="partner-title" className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">
            Ajansınızın yerine değil, yanında
          </h2>
          <p className="mt-3 text-base text-ink-soft lg:text-lg">
            Çalışan düzeninizi bozmanıza gerek yok. Reklam ekibiniz kendi panelindeki veriye bakar; SeelyRun ona
            pazarın geri kalanını getirir.
          </p>
        </div>
      </ScrollReveal>
      <div className="grid gap-5 md:grid-cols-2">
        {ROLES.map((role, i) => (
          <ScrollReveal key={role.who} delay={i * 0.08}>
            <div className="glass h-full rounded-xl2 border border-ink/10 p-7">
              <h3 className="text-lg font-bold" style={{ color: role.color }}>
                {role.who}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {role.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: role.color }} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Pilot ---------- */

const PILOT_POINTS = [
  "Mevcut reklam düzeninize dokunmadan",
  "Reklam hesabınıza erişim gerekmeden",
  "Ücretsiz, taahhütsüz",
];

export function Pilot() {
  return (
    <section id="pilot" className="mx-auto max-w-4xl scroll-mt-24 px-6 py-24">
      <ScrollReveal>
        <div
          className="relative overflow-hidden rounded-xl2 border border-ink/10 p-8 text-center sm:p-12"
          style={{
            background:
              "radial-gradient(60% 100% at 0% 0%, color-mix(in oklch, #ff6a2b 16%, transparent) 0%, transparent 60%), " +
              "radial-gradient(60% 100% at 100% 100%, color-mix(in oklch, #8b5cf6 16%, transparent) 0%, transparent 60%), " +
              "color-mix(in oklch, rgb(var(--glass-tint)) 5%, transparent)",
          }}
        >
          <span className="text-xs font-semibold uppercase tracking-wide text-[#FF6A2B]">Ücretsiz Pilot</span>
          <h2 className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">14 gün deneyin, işe yarıyorsa devam edin</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-ink-soft">
            14 gün boyunca rakiplerinizin reklam, fiyat ve stok hareketlerini ekibinize raporlarız. Sonunda ekibiniz
            zaman kazanmadıysa ve yeni reklam fikirleri çıkmadıysa devam etmeyiz.
          </p>
          <ul className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
            {PILOT_POINTS.map((p) => (
              <li key={p} className="flex items-center gap-2 text-sm font-medium text-ink">
                <Check className="h-4 w-4 text-[#06B6D4]" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-shadow hover:shadow-glow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Pilot için başvurun
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}

/* ---------- SSS ---------- */

const FAQ = [
  {
    q: "Ajansımız bunu zaten yapmıyor mu?",
    a: "Çoğu reklam ajansının işi hesap yönetimi, bütçe optimizasyonu ve kreatif üretimidir. Rakipleri düzenli ve kayıtlı şekilde izlemek ayrı bir iştir. SeelyRun bu veriyi ajansınıza da hazır hâlde sunar.",
  },
  {
    q: "Rakipleri kim belirliyor?",
    a: "Birlikte belirliyoruz. Sizin rakip gördüğünüz markalarla başlıyor, aynı kitleye reklam veren ama henüz fark etmediğiniz markaları da listeye ekliyoruz.",
  },
  {
    q: "Veriler ne sıklıkla güncelleniyor?",
    a: "Reklamlar haftalık olarak raporlanır. Fiyat ve stok her gün kontrol edilir; yalnızca önemli bir değişiklik olduğunda uyarı gönderilir, gereksiz bildirimle uğraşmazsınız.",
  },
  {
    q: "Reklam hesabımıza erişim gerekiyor mu?",
    a: "İzleme için hayır; yalnızca herkese açık bilgilerle çalışırız. Reklamlarınızı birlikte yürütmek isterseniz o aşamayı ayrıca konuşuruz.",
  },
  {
    q: "Hangi markalar için uygun?",
    a: "Reklam veren her e-ticaret markası için: kozmetik, takviye gıda, moda, ev & yaşam ve daha fazlası.",
  },
  {
    q: "Ücret ne kadar?",
    a: "Takip edilecek rakip sayısına ve seçtiğiniz modüllere göre değişir. Önce 14 günlük ücretsiz pilotla başlıyoruz; devam etmek isterseniz size özel teklif hazırlıyoruz.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-6 py-24">
      <SectionHeading eyebrow="SSS" title="Sık sorulan sorular" color="#06B6D4" />
      <div className="space-y-3">
        {FAQ.map((item) => (
          <details key={item.q} className="glass group rounded-xl border border-ink/10 px-6 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] [&::-webkit-details-marker]:hidden">
              {item.q}
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
