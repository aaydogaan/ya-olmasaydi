import { defineEventHandler, getRequestHeader, sendRedirect } from "h3";

/**
 * Eski WordPress URL'lerinden veya Google Görseller'den gelen
 * /wp-content/uploads/... ve /uploads/... isteklerini
 * kalıcı olarak (301) Cloudflare R2 CDN adresine yönlendirir.
 * Bu sayede 0 adet 404 hatası ve %100 SEO koruması sağlanır.
 */
const CANONICAL_ORIGIN = "https://yaolmasaydi.com";

/** Eski WordPress yazar adları -> yeni yazar sayfaları */
const LEGACY_AUTHORS: Record<string, string> = {
  admin: "selman",
  selman: "selman",
  "selman-aydogan": "selman",
  recep: "recep",
  "recep-aydogan": "recep",
};

export default defineEventHandler((event) => {
  const path = event.path || "";

  // 0. www -> çıplak alan adı (tek kanonik adres, kopya içerik olmasın)
  const host = (
    getRequestHeader(event, "x-forwarded-host") ||
    getRequestHeader(event, "host") ||
    ""
  )
    .split(",")[0]
    .trim()
    .toLowerCase();
  if (host.startsWith("www.yaolmasaydi.com")) {
    return sendRedirect(event, `${CANONICAL_ORIGIN}${path}`, 301);
  }

  // 1. WordPress legacy media redirects to CDN
  if (path.startsWith("/wp-content/uploads/")) {
    const clean = path.replace(/^\/wp-content\/uploads\//, "");
    return sendRedirect(event, `https://cdn.yaolmasaydi.com/${clean}`, 301);
  }

  if (path.startsWith("/uploads/")) {
    const clean = path.replace(/^\/uploads\//, "");
    return sendRedirect(event, `https://cdn.yaolmasaydi.com/${clean}`, 301);
  }

  // 2. Sitemap and RSS feed redirects
  const [pathname, search] = path.split("?");
  const qs = search ? `?${search}` : "";

  if (pathname === "/sitemap_index.xml" || pathname === "/sitemap_index.xml/") {
    return sendRedirect(event, "/sitemap.xml", 301);
  }

  // WordPress RSS adresleri -> yeni RSS akışı
  if (pathname === "/feed" || pathname === "/feed/" || pathname.endsWith("/feed") || pathname.endsWith("/feed/")) {
    return sendRedirect(event, "/rss.xml", 301);
  }

  // 3. Eski WP kategorileri artık bağımsız sayfa
  const LEGACY_CATEGORY_PAGES: Record<string, string> = {
    "hayatin-nasil-degisti": "/senin-hayatin-nasil-degisirdi",
    pod: "/ya-podcast",
  };
  const legacyCat = pathname.match(/^\/(?:category|kategori)\/([^/]+)\/?$/);
  if (legacyCat && LEGACY_CATEGORY_PAGES[legacyCat[1]]) {
    return sendRedirect(event, LEGACY_CATEGORY_PAGES[legacyCat[1]], 301);
  }

  // 4. WordPress category URL migration (/category/xyz -> /kategori/xyz)
  if (pathname.startsWith("/category/")) {
    const rest = pathname.replace(/^\/category\//, "").replace(/\/+$/, "");
    return sendRedirect(event, `/kategori/${rest}${qs}`, 301);
  }

  // 5. WordPress etiket sayfaları -> site içi arama
  const tag = pathname.match(/^\/tag\/([^/]+)\/?$/);
  if (tag) {
    let term = tag[1];
    try {
      term = decodeURIComponent(term);
    } catch {
      /* bozuk kodlama: olduğu gibi kullan */
    }
    term = term.replace(/[-_+]+/g, " ").trim();
    return sendRedirect(event, term ? `/ara?q=${encodeURIComponent(term)}` : "/ara", 301);
  }

  // 6. WordPress yazar adresleri -> yeni yazar sayfaları
  const author = pathname.match(/^\/author\/([^/]+)\/?$/);
  if (author) {
    const key = author[1].toLowerCase();
    const target = LEGACY_AUTHORS[key];
    if (!target) return sendRedirect(event, "/hakkimizda", 301);
    if (target !== author[1]) return sendRedirect(event, `/author/${target}`, 301);
  }

  // 7. Trailing slash 301 permanent redirect (consolidates PageRank & canonical URLs)
  if (
    pathname.length > 1 &&
    pathname.endsWith("/") &&
    !pathname.startsWith("/api") &&
    !pathname.startsWith("/__")
  ) {
    const clean = pathname.replace(/\/+$/, "");
    return sendRedirect(event, `${clean}${qs}`, 301);
  }
});
