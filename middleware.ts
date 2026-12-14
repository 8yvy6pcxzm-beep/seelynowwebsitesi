import { NextResponse, type NextRequest } from "next/server";

/** Aynı Next.js projesinden iki site sunulur:
 *  - seelynow.com           → app/(site)
 *  - seelyrun.seelynow.com  → app/seelyrun (kök "/" buraya yeniden yazılır)
 * Ana alan adından /seelyrun'a gelen olursa kalıcı olarak alt alan adına
 * yönlendirilir (aynı içerik iki adreste görünmesin). Yerelde (localhost)
 * önizleme için /seelyrun doğrudan açılabilir. */

const SEELYRUN_PATH = "/seelyrun";
const SEELYRUN_URL = "https://seelyrun.seelynow.com";
const MAIN_URL = "https://seelynow.com";
const MAIN_HOSTS = new Set(["seelynow.com", "www.seelynow.com"]);

export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").split(":")[0];
  const { pathname, search } = req.nextUrl;

  if (host.startsWith("seelyrun.")) {
    if (pathname === "/") {
      return NextResponse.rewrite(new URL(`${SEELYRUN_PATH}${search}`, req.url));
    }
    // SeelyRun tek sayfa; diğer yollar (yasal sayfalar vb.) ana sitede.
    return NextResponse.redirect(`${MAIN_URL}${pathname}${search}`);
  }

  if (MAIN_HOSTS.has(host) && pathname.startsWith(SEELYRUN_PATH)) {
    return NextResponse.redirect(`${SEELYRUN_URL}/${search}`, 308);
  }

  return NextResponse.next();
}

export const config = {
  // API, Next iç dosyaları, ikonlar ve uzantılı statik dosyalar (logo, widget.js) hariç.
  matcher: ["/((?!api|_next|icon|apple-icon|.*\\..*).*)"],
};
