import { createFileRoute } from "@tanstack/react-router";
import { AUTHORS, SITE, getCategory } from "@/data/site";
import { getAllPublicPosts } from "@/lib/public-posts";
import { coverUrl } from "@/lib/utils";

const BASE = "https://yaolmasaydi.com";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** RSS 2.0 akışı (son 30 yazı) — feed okuyucular ve Google Discover için */
export const Route = createFileRoute("/rss.xml")({
  server: {
    handlers: {
      GET: async () => {
        const posts = (await getAllPublicPosts()).slice(0, 30);
        const items = posts
          .map((p) => {
            const url = `${BASE}/${p.slug}`;
            const img = coverUrl(p.image);
            return [
              "<item>",
              `<title>${esc(p.title)}</title>`,
              `<link>${url}</link>`,
              `<guid isPermaLink="true">${url}</guid>`,
              `<pubDate>${new Date(`${p.publishedAt}T09:00:00+03:00`).toUTCString()}</pubDate>`,
              `<dc:creator>${esc(AUTHORS[p.author]?.name ?? "Ya Olmasaydı")}</dc:creator>`,
              `<category>${esc(getCategory(p.category)?.name ?? "")}</category>`,
              `<description>${esc(p.excerpt || "")}</description>`,
              img ? `<enclosure url="${esc(img)}" type="image/${img.endsWith(".avif") ? "avif" : img.endsWith(".png") ? "png" : img.match(/\.jpe?g$/) ? "jpeg" : "webp"}" length="0"/>` : "",
              "</item>",
            ].join("");
          })
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(SITE.name)}</title>
<link>${BASE}/</link>
<description>${esc(SITE.tagline)}</description>
<language>tr</language>
<atom:link href="${BASE}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
</channel>
</rss>
`;
        return new Response(xml, {
          headers: {
            "content-type": "application/rss+xml; charset=utf-8",
            "cache-control": "public, max-age=600, s-maxage=600",
          },
        });
      },
    },
  },
});
