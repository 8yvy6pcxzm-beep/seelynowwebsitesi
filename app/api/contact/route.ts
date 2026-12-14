import { NextResponse } from "next/server";
import { CONTACT_EMAIL } from "@/lib/constants";

/** İletişim formu gönderimi — mesajı Resend API ile CONTACT_EMAIL adresine
 * iletir; "Yanıtla" doğrudan ziyaretçiye gider (reply_to).
 * Gerekli env: RESEND_API_KEY. İsteğe bağlı: CONTACT_FROM (Resend'de
 * doğrulanmış alan adından bir gönderici, ör. "Seelynow <form@seelynow.com>"). */

const MAX = { name: 100, email: 200, message: 5000 };

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(req: Request) {
  let body: { name?: unknown; email?: unknown; message?: unknown; company?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  // Honeypot: gerçek kullanıcılar bu gizli alanı doldurmaz; botlara sessizce "tamam" de.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Lütfen tüm alanları doldurun." }, { status: 400 });
  }
  if (name.length > MAX.name || email.length > MAX.email || message.length > MAX.message) {
    return NextResponse.json({ error: "Mesaj çok uzun." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Geçerli bir e-posta adresi girin." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY tanımlı değil — mesaj gönderilemedi.");
    return NextResponse.json({ error: "Form şu an çalışmıyor." }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Seelynow Form <onboarding@resend.dev>",
      to: [CONTACT_EMAIL],
      reply_to: email,
      subject: `Web sitesi formu: ${name}`,
      text: `Ad: ${name}\nE-posta: ${email}\n\n${message}`,
      html: `<p><strong>Ad:</strong> ${escapeHtml(name)}<br><strong>E-posta:</strong> ${escapeHtml(email)}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend hatası:", res.status, await res.text());
    return NextResponse.json({ error: "Mesaj gönderilemedi." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
