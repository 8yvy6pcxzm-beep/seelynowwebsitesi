"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { GlowButton } from "@/components/motion/glow-button";
import { CONTACT_EMAIL } from "@/lib/constants";

/** İletişim — minimalist, cam efektli form. Gönderim /api/contact route'una
 * gider; o da mesajı Resend ile CONTACT_EMAIL adresine iletir.
 * Bento kartlarındaki "Bu Hizmet İçin Brief Ver" ve ürün kartlarındaki
 * "Demo İste" linkleri `?service=` query param'ı ile buraya gelir — mesaj
 * alanı ilgili hizmetle önceden doldurulur. */
type ContactProps = {
  /** URL'de ?service= yoksa mesaj alanına yazılacak başlangıç metni. */
  defaultMessage?: string;
};

export function Contact({ defaultMessage }: ContactProps = {}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const searchParams = useSearchParams();
  const service = searchParams.get("service");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Mesaj gönderilemedi.");
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Mesaj gönderilemedi.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-24">
      <ScrollReveal>
        <div className="mb-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-magic-cyan">İletişim</span>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Bize yazın</h2>
          <p className="mt-2 text-base text-ink-soft lg:text-lg">
            Ya da doğrudan <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent-400 underline underline-offset-4">{CONTACT_EMAIL}</a>
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <form
          onSubmit={handleSubmit}
          className="glass neon-ring space-y-4 rounded-xl2 p-8"
          style={{ "--neon-color": "#8b5cf6" } as React.CSSProperties}
        >
          {status === "sent" ? (
            <p className="py-6 text-center text-ink">
              Teşekkürler — mesajınız alındı, en kısa sürede dönüş yapacağız.
            </p>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  name="name"
                  type="text"
                  maxLength={100}
                  placeholder="Adınız"
                  className="rounded-xl border border-ink/10 bg-ink/5 px-4 py-3 text-sm text-ink placeholder:text-ink-soft focus:border-accent-500 focus:outline-none"
                />
                <input
                  required
                  name="email"
                  type="email"
                  maxLength={200}
                  placeholder="E-posta"
                  className="rounded-xl border border-ink/10 bg-ink/5 px-4 py-3 text-sm text-ink placeholder:text-ink-soft focus:border-accent-500 focus:outline-none"
                />
              </div>
              <textarea
                required
                name="message"
                maxLength={5000}
                rows={4}
                placeholder="Nasıl yardımcı olabiliriz?"
                defaultValue={
                  service ? `Merhaba, "${service}" hizmeti hakkında brief vermek istiyorum:\n\n` : defaultMessage
                }
                className="w-full resize-none rounded-xl border border-ink/10 bg-ink/5 px-4 py-3 text-sm text-ink placeholder:text-ink-soft focus:border-accent-500 focus:outline-none"
              />
              {/* Honeypot — ekranda görünmez, sadece botlar doldurur */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />
              {status === "error" && (
                <p role="alert" className="text-center text-sm text-red-400">
                  {error} Lütfen doğrudan{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4">
                    {CONTACT_EMAIL}
                  </a>{" "}
                  adresine yazın.
                </p>
              )}
              <GlowButton
                type="submit"
                variant="primary"
                className="w-full justify-center"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Gönderiliyor…" : "Gönder"}
              </GlowButton>
            </>
          )}
        </form>
      </ScrollReveal>
    </section>
  );
}
