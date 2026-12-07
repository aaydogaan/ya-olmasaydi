import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PostCard } from "@/components/post/PostCard";
import { CATEGORIES, getCategory } from "@/data/site";
import { coverUrl } from "@/lib/utils";
import { getCategoryPostsAction } from "@/lib/public-actions";

export const Route = createFileRoute("/kategori/$slug")({
  loader: async ({ params }) => {
    const cat = getCategory(params.slug);
    if (!cat) throw notFound();
    const posts = await getCategoryPostsAction({ data: params.slug });
    return { cat, posts };
  },
  head: ({ loaderData }) => {
    const cat = loaderData?.cat;
    if (!cat) return {};
    const posts = loaderData?.posts ?? [];
    const title = `${cat.name} Yazıları - Ya Olmasaydı`;
    const description = cat.seoDescription;
    const canonical = `https://yaolmasaydi.com/kategori/${cat.slug}`;
    const image = coverUrl(posts.find((p) => p.image)?.image) ?? "https://yaolmasaydi.com/og-logo.jpg";

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${canonical}#webpage`,
          url: canonical,
          name: title,
          description,
          inLanguage: "tr",
          isPartOf: { "@id": "https://yaolmasaydi.com/#website" },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: posts.length,
            itemListElement: posts.slice(0, 20).map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `https://yaolmasaydi.com/${p.slug}`,
              name: p.title,
            })),
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Anasayfa", item: "https://yaolmasaydi.com/" },
            { "@type": "ListItem", position: 2, name: cat.name, item: canonical },
          ],
        },
      ],
    };

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: canonical },
        { property: "og:image", content: image },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: canonical }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
    };
  },
  component: CategoryPage,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="site-wrap py-24 text-center">
        <h1 className="font-display text-3xl font-semibold">Kategori bulunamadı</h1>
        <Link to="/" className="btn-black mt-6 inline-flex">
          Anasayfaya dön
        </Link>
      </div>
    </SiteLayout>
  ),
});

function CategoryPage() {
  const { cat, posts } = Route.useLoaderData();
  const others = CATEGORIES.filter((c) => c.slug !== cat.slug);
  return (
    <SiteLayout>
      <header
        className="relative overflow-hidden border-b border-line bg-paper py-14 text-center"
        style={{ borderTop: `4px solid ${cat.color}` }}
      >
        <nav aria-label="Sayfa yolu" className="mb-4 text-xs text-muted">
          <Link to="/" className="hover:text-fg">
            Anasayfa
          </Link>
          <span className="mx-1.5" aria-hidden="true">/</span>
          <span>{cat.name}</span>
        </nav>
        <span className="cat-pill" data-cat={cat.slug}>
          Kategori
        </span>
        <h1 className="mt-3 font-display text-3xl font-semibold md:text-5xl">{cat.name}</h1>
        <p className="mx-auto mt-4 max-w-2xl px-5 leading-relaxed text-dim">{cat.seoDescription}</p>
        <p className="mt-3 text-sm font-medium text-muted">{posts.length} yazı</p>
      </header>
      <div className="site-wrap py-10">
        {posts.length === 0 ? (
          <p className="text-center text-muted">
            Bu kategoride henüz yazı yok.{" "}
            <Link to="/" className="text-accent">
              Anasayfaya dön
            </Link>
          </p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        )}

        <nav aria-label="Diğer kategoriler" className="mt-14 border-t border-line pt-8">
          <h2 className="mb-4 font-display text-xl font-semibold">Diğer kategoriler</h2>
          <div className="flex flex-wrap gap-2">
            {others.map((c) => (
              <Link
                key={c.slug}
                to="/kategori/$slug"
                params={{ slug: c.slug }}
                className="cat-pill"
                data-cat={c.slug}
              >
                {c.name}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </SiteLayout>
  );
}
