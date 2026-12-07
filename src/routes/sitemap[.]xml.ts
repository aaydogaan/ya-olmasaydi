import { createFileRoute } from "@tanstack/react-router";
import { AUTHORS, CATEGORIES } from "@/data/site";
import { getAllPublicPosts } from "@/lib/public-posts";
import { coverUrl } from "@/lib/utils";

const BASE = "https://yaolmasaydi.com";

const STATIC_PAGES = [
  "ya-podcast",
  "hakkimizda",
  "iletisim",
  "yazar-ol",
  "senin-hayatin-nasil-degisirdi",
  "oneriler",
  "sartlar-ve-kosullar",
  "gizlilik-politikasi",
];

/** Yazının son değiştiği gün: güncelleme varsa o, yoksa yayın tarihi */
const lastMod = (p: { publishedAt: string; updatedAt?: string }) =>
  p.updatedAt && p.updatedAt > p.publishedAt ? p.updatedAt : p.publishedAt;
const newest = (dates: string[]) => dates.reduce<string | undefined>((m, d) => (!m || d > m ? d : m), undefined);

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Canlı sitemap: admin panelinden eklenen yazılar otomatik olarak girer.
 */
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const posts = await getAllPublicPosts();
        const latest = newest(posts.map(lastMod));
        const urls: string[] = [];

        urls.push(`<url><loc>${BASE}/</loc>${latest ? `<lastmod>${latest}</lastmod>` : ""}</url>`);
        for (const c of CATEGORIES) {
          const last = newest(posts.filter((p) => p.category === c.slug).map(lastMod));
          urls.push(
            `<url><loc>${BASE}/kategori/${c.slug}</loc>${last ? `<lastmod>${last}</lastmod>` : ""}</url>`,
          );
        }
        for (const a of Object.values(AUTHORS)) {
          const last = newest(posts.filter((p) => p.author === a.slug).map(lastMod));
          urls.push(
            `<url><loc>${BASE}/author/${a.slug}</loc>${last ? `<lastmod>${last}</lastmod>` : ""}</url>`,
          );
        }
        for (const p of STATIC_PAGES) urls.push(`<url><loc>${BASE}/${p}</loc></url>`);
        for (const p of posts) {
          const img = coverUrl(p.image);
          urls.push(
            `<url><loc>${BASE}/${esc(p.slug)}</loc><lastmod>${lastMod(p)}</lastmod>` +
              (img
                ? `<image:image><image:loc>${esc(img)}</image:loc><image:title>${esc(p.title)}</image:title></image:image>`
                : "") +
              `</url>`,
          );
        }

        const xml =
          `<?xml version="1.0" encoding="UTF-8"?>\n` +
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
          urls.join("\n") +
          `\n</urlset>\n`;

        return new Response(xml, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=600, s-maxage=600",
          },
        });
      },
    },
  },
});
