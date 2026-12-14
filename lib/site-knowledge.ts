// Seely asistanının bilgi kaynağı: seelynow.com ve tüm alt alan adı siteleri.
// Sitelerin canlı metni okunur ve 1 saat hafızada tutulur. Böylece sitelere
// ne eklenirse asistan kendiliğinden öğrenir, prompt'u elle güncellemek
// gerekmez. Henüz yayında olmayan bir site (ör. SeelyRun) sessizce atlanır ve
// yayına girdiği ilk saat içinde otomatik dahil olur.
// Yeni bir alt alan adı sitesi açılınca buraya bir satır eklemek yeterli.

export const SITES = [
  { name: "seelynow (ajansın ana sitesi)", url: "https://seelynow.com" },
  { name: "SeelyDeal (AI destekli teklif yazılımı)", url: "https://seelydeal.seelynow.com" },
  { name: "SeelyRun (rakip istihbaratı & reklam desteği)", url: "https://seelyrun.seelynow.com" },
];

const TTL_MS = 60 * 60 * 1000;
const MAX_CHARS_PER_SITE = 15000;

let cache: { at: number; text: string } | null = null;

function htmlToText(html: string) {
  const stripped = html
    .replace(/<(script|style|noscript|svg|head)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, "\n")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
  const lines = stripped.split("\n").map((l) => l.trim()).filter(Boolean);
  return lines.join("\n").slice(0, MAX_CHARS_PER_SITE);
}

async function readSite(site: (typeof SITES)[number]) {
  try {
    const res = await fetch(site.url, { cache: "no-store", signal: AbortSignal.timeout(6000) });
    if (!res.ok) return null;
    const text = htmlToText(await res.text());
    return text.length > 200 ? `### ${site.name} — ${site.url}\n${text}` : null;
  } catch {
    return null;
  }
}

export async function getSiteKnowledge() {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.text;
  const parts = await Promise.all(SITES.map(readSite));
  const live = parts.filter((p): p is string => Boolean(p));
  const offline = SITES.filter((_, i) => !parts[i]).map((s) => `${s.name} (${s.url})`);
  let text = live.join("\n\n");
  if (offline.length) {
    text += `\n\nŞu an ayrı sitesi henüz yayında olmayanlar (ana sitedeki bilgiyi kullan, bu adrese yönlendirme): ${offline.join(", ")}`;
  }
  // Hiçbir site okunamadıysa boş bilgiyi önbelleğe alma, sonraki istekte tekrar dene.
  if (live.length) cache = { at: Date.now(), text };
  return text;
}
