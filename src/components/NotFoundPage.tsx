import { Link } from "@tanstack/react-router";
import { IconDice } from "@/components/icons";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { getCategory } from "@/data/site";
import { useSiteLists } from "@/lib/use-site-lists";
import { coverUrl } from "@/lib/utils";

/** Bulunamayan sayfalar için ortak, markaya uygun 404 ekranı */
export function NotFoundPage({ kind = "sayfa" }: { kind?: "sayfa" | "yazı" | "kategori" }) {
  const { liked, latest } = useSiteLists();
  const picks = (liked.length ? liked : latest).slice(0, 3);
  const what = kind === "yazı" ? "bu yazı" : kind === "kategori" ? "bu kategori" : "bu sayfa";

  return (
    <SiteLayout>
      <section className="site-wrap py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-[6rem] leading-none font-bold tracking-tight text-brand md:text-[8rem]">
            4<span className="inline-block -rotate-12 text-fg">0</span>4
          </p>
          <svg viewBox="0 0 200 16" className="mx-auto mt-2 h-4 w-40 text-brand" aria-hidden="true">
            <path
              d="M2 8 Q 14 1 26 8 T 50 8 T 74 8 T 98 8 T 122 8 T 146 8 T 170 8 T 198 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <h1 className="mt-6 font-display text-3xl font-semibold md:text-4xl">Ya {what} hiç olmasaydı?</h1>
          <p className="mx-auto mt-4 max-w-lg text-dim">
            Görünüşe göre tam da öyle oldu. Aradığın {kind} ya hiç var olmadı ya da başka bir yere taşındı. Dünya yine de
            dönmeye devam ediyor, sen de okumaya devam edebilirsin.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/rastgele"
              search={{ haric: undefined }}
              className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <IconDice className="size-4" />
              Beni şaşırt
            </Link>
            <Link to="/" className="btn-black inline-flex">
              Anasayfaya dön
            </Link>
          </div>
        </div>

        {picks.length > 0 ? (
          <div className="mx-auto mt-16 max-w-4xl">
            <p className="mb-5 text-center text-sm font-medium text-muted">Ya da en çok okunanlardan biriyle başla</p>
            <div className="grid gap-5 sm:grid-cols-3">
              {picks.map((p) => {
                const img = coverUrl(p.image);
                return (
                  <Link key={p.slug} to="/$slug" params={{ slug: p.slug }} className="group block">
                    <div className="aspect-video overflow-hidden rounded-xl bg-paper">
                      {img ? (
                        <img
                          src={img}
                          alt=""
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <span className="cover-art block size-full" data-cat={p.category} />
                      )}
                    </div>
                    <span className="cat-dot mt-3" data-cat={p.category}>
                      {getCategory(p.category)?.name}
                    </span>
                    <h2 className="mt-1 line-clamp-2 font-display text-base leading-snug font-semibold group-hover:text-brand">
                      {p.title}
                    </h2>
                  </Link>
                );
              })}
            </div>
          </div>
        ) : null}
      </section>
    </SiteLayout>
  );
}
