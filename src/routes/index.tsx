import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaBanner } from "@/components/home/CtaBanner";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { Sidebar } from "@/components/home/Sidebar";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PostCard } from "@/components/post/PostCard";
import { getPublicAllPostsAction } from "@/lib/public-actions";

const POSTS_PER_PAGE = 10;

export const Route = createFileRoute("/")({
  loader: async () => {
    const all = await getPublicAllPostsAction();
    // Sadece ilk sayfayı gönder; tüm liste HTML'e gömülmesin
    return { posts: all.slice(0, POSTS_PER_PAGE), total: all.length };
  },
  head: () => ({
    meta: [
      { title: "Ya Olmasaydı - Dünyanın En İlginç Alternatif Senaryoları" },
      {
        name: "description",
        content:
          "Elektrik, Ay ya da internet olmasaydı ne olurdu? Bilim, tarih, doğa ve kültür üzerine düşündüren “ya olmasaydı” senaryoları Ya Olmasaydı'da.",
      },
      { property: "og:title", content: "Ya Olmasaydı - Dünyanın En İlginç Alternatif Senaryoları" },
      {
        property: "og:description",
        content:
          "Elektrik, Ay ya da internet olmasaydı ne olurdu? Bilim, tarih, doğa ve kültür üzerine düşündüren “ya olmasaydı” senaryoları Ya Olmasaydı'da.",
      },
      { property: "og:url", content: "https://yaolmasaydi.com/" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://yaolmasaydi.com/og-logo.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Ya Olmasaydı - Dünyanın En İlginç Alternatif Senaryoları" },
      {
        name: "twitter:description",
        content:
          "Elektrik, Ay ya da internet olmasaydı ne olurdu? Bilim, tarih, doğa ve kültür üzerine düşündüren “ya olmasaydı” senaryoları Ya Olmasaydı'da.",
      },
      { name: "twitter:image", content: "https://yaolmasaydi.com/og-logo.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://yaolmasaydi.com/" }],
  }),
  component: Home,
});

function Home() {
  const { posts: postsToShow, total } = Route.useLoaderData();
  const totalPages = Math.ceil(total / POSTS_PER_PAGE);

  return (
    <SiteLayout>
      <h1 className="sr-only">
        Ya Olmasaydı - Dünyanın En İlginç Alternatif Senaryoları
      </h1>
      <HeroCarousel />
      <div className="site-wrap py-8">
        <h2 className="mb-6 font-display text-[1.65rem] font-semibold text-fg">
          Haftanın Hitleri
        </h2>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_300px] lg:gap-10">
          <div>
            <div className="grid gap-8 md:grid-cols-2">
              {postsToShow.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>

            {/* Pagination / Eski Yazılar Navigation */}
            {totalPages > 1 && (
              <div className="mt-12 flex flex-col items-center gap-4 border-t border-line/60 pt-8 sm:flex-row sm:justify-between">
                <Link
                  to={"/page/$page" as any}
                  params={{ page: "2" } as any}
                  className="btn-black text-xs font-semibold px-6 py-2.5"
                >
                  Eski Yazılar ›
                </Link>

                <div className="flex items-center gap-2">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg bg-ink text-xs font-bold text-inverse shadow-xs">
                    1
                  </span>

                  {Array.from({ length: Math.min(totalPages - 1, 4) }, (_, i) => i + 2)
                    .concat(totalPages > 5 ? [totalPages] : [])
                    .map((p, idx, arr) => (
                      <span key={p} className="inline-flex items-center gap-2">
                        {idx > 0 && p - arr[idx - 1] > 1 && (
                          <span className="text-xs text-muted">...</span>
                        )}
                        <Link
                          to={"/page/$page" as any}
                          params={{ page: String(p) } as any}
                          className="inline-flex size-9 items-center justify-center rounded-lg border border-line bg-paper text-xs font-semibold text-fg hover:border-fg transition-colors"
                        >
                          {p}
                        </Link>
                      </span>
                    ))}

                  <Link
                    to={"/page/$page" as any}
                    params={{ page: "2" } as any}
                    className="inline-flex h-9 items-center justify-center rounded-lg border border-line bg-paper px-3 text-xs font-semibold text-fg hover:border-fg transition-colors"
                  >
                    Sonraki ›
                  </Link>
                </div>
              </div>
            )}
          </div>
          <div className="lg:sticky lg:top-24">
            <Sidebar />
          </div>
        </div>
      </div>
      <CtaBanner />
    </SiteLayout>
  );
}
