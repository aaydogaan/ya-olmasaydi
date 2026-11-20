import { FormEvent, useEffect, useState } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { IconSearch } from "@/components/icons";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PostCard } from "@/components/post/PostCard";
import { CATEGORIES } from "@/data/site";
import { searchPostsAction } from "@/lib/public-actions";

type Search = { q?: string };

export const Route = createFileRoute("/ara")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    q: typeof s.q === "string" ? s.q.slice(0, 100) : "",
  }),
  loaderDeps: ({ search }) => ({ q: search.q ?? "" }),
  loader: async ({ deps }) => {
    const q = deps.q.trim();
    const results = q ? await searchPostsAction({ data: { q } }) : [];
    return { q, results };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData?.q
          ? `"${loaderData.q}" için arama sonuçları - Ya Olmasaydı`
          : "Arama - Ya Olmasaydı",
      },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q, results } = Route.useLoaderData();
  const navigate = useNavigate();
  const [value, setValue] = useState(q);
  useEffect(() => setValue(q), [q]);

  function submit(e: FormEvent) {
    e.preventDefault();
    navigate({ to: "/ara", search: { q: value.trim() } });
  }

  return (
    <SiteLayout>
      <header className="border-b border-line bg-paper py-12">
        <div className="site-wrap max-w-2xl text-center">
          <h1 className="font-display text-3xl font-semibold">
            {q ? `“${q}”` : "Ne olmasaydı?"}
          </h1>
          {q ? (
            <p className="mt-2 text-sm text-muted">
              {results.length > 0 ? `${results.length} yazı bulundu` : "Sonuç bulunamadı"}
            </p>
          ) : null}
          <form
            onSubmit={submit}
            role="search"
            className="mx-auto mt-6 flex max-w-lg items-center gap-2 rounded-full border border-line bg-bg px-4 py-1.5 shadow-xs focus-within:border-fg"
          >
            <IconSearch className="size-4 shrink-0 text-muted" />
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Örn: ay, elektrik, osmanlı…"
              aria-label="Sitede ara"
              className="min-w-0 flex-1 border-0 bg-transparent py-2 text-sm outline-none"
            />
            <button type="submit" className="rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-inverse">
              Ara
            </button>
          </form>
        </div>
      </header>
      <div className="site-wrap py-10">
        {results.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        ) : (
          <div className="text-center">
            <p className="text-dim">
              {q ? "Farklı bir kelime deneyin ya da kategorilere göz atın:" : "Kategorilere göz atın:"}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {CATEGORIES.map((c) => (
                <Link key={c.slug} to="/kategori/$slug" params={{ slug: c.slug }} className="cat-pill" data-cat={c.slug}>
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
