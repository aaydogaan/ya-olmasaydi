/**
 * Yazı gövdesindeki HTML'i yayın için temizler. İdempotent: aynı HTML'e
 * ikinci kez uygulamak bir şey değiştirmez.
 *
 * - WordPress blok yorumlarını (<!-- wp:... -->) atar
 * - /wp-content/uploads/... görsellerini doğrudan CDN'e yönlendirir
 *   (her görselde 301 yönlendirme turunu ortadan kaldırır)
 * - https://yaolmasaydi.com/slug/ iç linklerini /slug yapar
 * - script/style ve satır içi olay işleyicilerini, izinsiz iframe'leri atar
 * - görselleri tembel yükler
 */
const CDN = "https://cdn.yaolmasaydi.com/";

const ALLOWED_IFRAME_HOSTS = new Set([
  "player-widget.mixcloud.com",
  "www.mixcloud.com",
  "www.youtube.com",
  "www.youtube-nocookie.com",
  "open.spotify.com",
]);

function toCdn(url: string) {
  return url.replace(
    /^(?:https?:\/\/(?:www\.)?yaolmasaydi\.com)?\/wp-content\/uploads\//,
    CDN,
  );
}

function toInternal(href: string) {
  const media = toCdn(href);
  if (media !== href) return media;
  const m = href.match(/^https?:\/\/(?:www\.)?yaolmasaydi\.com(\/[^?#]*)?([?#].*)?$/);
  if (!m) return href;
  let path = (m[1] || "/").replace(/^\/category\//, "/kategori/");
  if (path.length > 1) path = path.replace(/\/+$/, "");
  return path + (m[2] || "");
}

export function normalizeContentHtml(html: string | null | undefined): string {
  if (!html) return "";
  let s = html;
  s = s.replace(/<!--[\s\S]*?-->/g, "");
  // Eski WordPress hack'inden kalma, ekran dışına itilmiş gizli spam blokları
  s = s.replace(
    /<div[^>]*style="[^"]*position:\s*absolute;[^"]*left:\s*-\d{3,}px[^"]*"[^>]*>[\s\S]*?<\/div>/gi,
    "",
  );
  s = s.replace(/<(script|style|object|embed|applet)\b[\s\S]*?<\/\1>/gi, "");
  s = s.replace(/<\/?(?:script|style|object|embed|applet|base|meta|link)\b[^>]*>/gi, "");
  // Sadece etiketlerin İÇİNDE: olay işleyicileri (tırnaklı/tırnaksız, "/" ile
  // ayrılmış) ve javascript:/vbscript:/data:text/html bağlantıları
  s = s.replace(/<[a-z][^>]*>/gi, (tag) =>
    tag
      .replace(/^(<[a-z0-9]+)\/+(?=on[a-z]+\s*=)/i, "$1 ")
      .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, " ")
      .replace(
        /\s(href|src|action|formaction|xlink:href)\s*=\s*(?:"\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^"]*"|'\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^']*'|(?:javascript|vbscript|data:text\/html)[^\s>]*)/gi,
        ' $1="#"',
      )
      .replace(/\s+>$/, ">"),
  );
  s = s.replace(/<iframe\b[\s\S]*?<\/iframe>/gi, (tag) => {
    const src = tag.match(/\ssrc="([^"]+)"/i)?.[1];
    if (!src) return "";
    try {
      if (!ALLOWED_IFRAME_HOSTS.has(new URL(src.replace(/&amp;/g, "&")).host)) return "";
    } catch {
      return "";
    }
    let t = tag.replace(/\s+frameborder="[^"]*"/i, "");
    if (!/\sloading=/i.test(t)) t = t.replace(/<iframe/i, '<iframe loading="lazy"');
    if (!/\stitle=/i.test(t)) t = t.replace(/<iframe/i, '<iframe title="Ya Olmasaydı Podcast"');
    return t;
  });
  s = s.replace(/<img\b[^>]*>/gi, (tag) => {
    let t = tag
      .replace(/\ssrc="([^"]+)"/i, (_, u) => ` src="${toCdn(u)}"`)
      .replace(/\ssrcset="([^"]+)"/i, (_, set: string) => {
        const fixed = set
          .split(",")
          .map((part) => {
            const [u, ...rest] = part.trim().split(/\s+/);
            return [toCdn(u), ...rest].join(" ");
          })
          .join(", ");
        return ` srcset="${fixed}"`;
      });
    if (!/\sloading=/i.test(t)) t = t.replace(/<img/i, '<img loading="lazy"');
    if (!/\sdecoding=/i.test(t)) t = t.replace(/<img/i, '<img decoding="async"');
    if (!/\salt=/i.test(t)) t = t.replace(/<img/i, '<img alt=""');
    return t;
  });
  s = s.replace(/<a\b[^>]*>/gi, (tag) =>
    tag.replace(/\shref="([^"]+)"/i, (_, u) => ` href="${toInternal(u)}"`),
  );
  // Sayfa başlığı zaten H1; gövdede ikinci H1 olmasın
  s = s.replace(/<(\/?)h1(\b[^>]*)>/gi, "<$1h2$2>");
  // WordPress yazılarında ara başlıklar H3 ile başlıyor; H2 yoksa başlıkları
  // bir kademe yukarı taşı ki H1 -> H2 -> H3 sırası bozulmasın.
  if (!/<h2\b/i.test(s) && /<h3\b/i.test(s)) {
    s = s.replace(
      /<(\/?)h([3-6])(\b[^>]*)>/gi,
      (_m, slash: string, lvl: string, rest: string) => `<${slash}h${Number(lvl) - 1}${rest}>`,
    );
  }
  s = s.replace(/<p>\s*(?:&nbsp;)?\s*<\/p>/gi, "");
  return s.replace(/\n{3,}/g, "\n\n").trim();
}

/** HTML'den düz metin özet çıkarır */
export function plainExcerpt(html: string | null | undefined, max = 180): string {
  if (!html) return "";
  const text = html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|iframe|figure|figcaption)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#8217;|&#039;|&rsquo;/g, "’")
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;|&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ") > max * 0.6 ? cut.lastIndexOf(" ") : max).trim() + "…";
}
