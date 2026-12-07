import { createFileRoute } from "@tanstack/react-router";
import { getAllPublicPosts } from "@/lib/public-posts";

/**
 * /kart/<yazı> → 1200x630 paylaşım görseli
 * /kart/<yazı>?bicim=hikaye → 1080x1920 hikâye görseli
 * Üretilen görseller bellekte tutulur, tarayıcı ve Cloudflare için uzun önbellek başlığı gönderilir.
 */
const cache = new Map<string, Buffer>();
const MAX = 80;

export const Route = createFileRoute("/kart/$slug")({
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        const format = new URL(request.url).searchParams.get("bicim") === "hikaye" ? "hikaye" : "og";
        const post = (await getAllPublicPosts()).find((p) => p.slug === params.slug);
        if (!post) return new Response("Bulunamadı", { status: 404 });

        const key = `${post.slug}:${format}:${post.updatedAt ?? post.publishedAt}:${post.image ?? ""}`;
        let img = cache.get(key);
        if (!img) {
          try {
            const { renderShareCard } = await import("@/lib/share-card.server");
            img = await renderShareCard(post, format);
          } catch (err) {
            console.error("[kart] üretilemedi:", post.slug, err);
            return new Response("Görsel üretilemedi", { status: 500 });
          }
          if (cache.size >= MAX) cache.delete(cache.keys().next().value as string);
          cache.set(key, img);
        }

        return new Response(new Uint8Array(img), {
          headers: {
            "Content-Type": "image/jpeg",
            "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
            "Content-Disposition": `inline; filename="ya-olmasaydi-${post.slug}${format === "hikaye" ? "-hikaye" : ""}.jpg"`,
          },
        });
      },
    },
  },
});
