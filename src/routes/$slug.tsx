import { useMemo, useRef } from "react";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { IconClock, IconDice } from "@/components/icons";
import { AwardCard } from "@/components/home/AwardCard";
import { SidebarSearch } from "@/components/home/SidebarSearch";
import { SocialLinks } from "@/components/SocialLinks";
import { MiniPost } from "@/components/post/MiniPost";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { NotFoundPage } from "@/components/NotFoundPage";
import { Avatar } from "@/components/post/Avatar";
import { CommentBox } from "@/components/post/CommentBox";
import { PollBox } from "@/components/post/PollBox";
import { NextScenario, ReadingProgress, TableOfContents, withHeadingIds } from "@/components/post/ReadingAids";
import { StoryShareButton } from "@/components/post/StoryShareButton";
import { Cover } from "@/components/post/Cover";
import { ShareIcons } from "@/components/post/ShareIcons";
import { formatRelativeTr, readTime } from "@/lib/post-format";
import { AUTHORS, getCategory } from "@/data/site";
import { getPublicPostAction } from "@/lib/public-actions";
import { getRequestedByReadersAction } from "@/lib/interaction-actions";
import { clampDescription, seoTitle } from "@/lib/seo";
import { coverUrl } from "@/lib/utils";
import { useSiteLists } from "@/lib/use-site-lists";

export const Route = createFileRoute("/$slug")({
  loader: async ({ params }) => {
    const res = await getPublicPostAction({ data: params.slug });
    if (!res) throw notFound();
    const requestedBy = await getRequestedByReadersAction({ data: res.post.title }).catch(() => null);
    return { ...res, requestedBy };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) return {};
    const title = seoTitle(post.seo?.title || post.title);
    const desc = clampDescription(
      post.seo?.description ||
        post.excerpt ||
        `${post.title} senaryosunu ve detaylarını Ya Olmasaydı'da keşfedin.`,
    );
    const imgUrl = coverUrl(post.image) ?? "https://yaolmasaydi.com/og-logo.jpg";
    const modified = (post as { updatedAt?: string }).updatedAt || post.publishedAt;
    // Otomatik paylaşım kartı (başlık + kapak); sürüm parametresi kart güncellenince önbelleği kırar
    const cardUrl = `https://yaolmasaydi.com/kart/${post.slug}?v=${encodeURIComponent(modified)}`;
    const canonical = `https://yaolmasaydi.com/${post.slug}`;
    const cat = getCategory(post.category);
    const authorObj = AUTHORS[post.author as keyof typeof AUTHORS] || AUTHORS.recep;

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BlogPosting",
          "@id": `${canonical}#article`,
          isPartOf: {
            "@type": "WebPage",
            "@id": canonical,
          },
          headline: post.title,
          description: desc,
          image: [imgUrl],
          datePublished: post.publishedAt,
          dateModified: modified,
          inLanguage: "tr",
          mainEntityOfPage: canonical,
          articleSection: cat?.name || "Genel",
          keywords: (post.tags || []).join(", "),
          commentCount: loaderData.comments.length,
          author: {
            "@type": "Person",
            name: authorObj.name,
            url: `https://yaolmasaydi.com/author/${authorObj.slug}`,
            jobTitle: authorObj.role,
            sameAs: authorObj.sameAs,
          },
          publisher: {
            "@type": "Organization",
            name: "Ya Olmasaydı",
            url: "https://yaolmasaydi.com/",
            logo: {
              "@type": "ImageObject",
              url: "https://yaolmasaydi.com/images/logo.png",
            },
          },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${canonical}#breadcrumb`,
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Anasayfa",
              item: "https://yaolmasaydi.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: cat?.name || "Kategori",
              item: `https://yaolmasaydi.com/kategori/${post.category}`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: post.title,
              item: canonical,
            },
          ],
        },
      ],
    };

    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:image", content: cardUrl },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: post.title },
        { property: "og:url", content: canonical },
        { property: "og:type", content: "article" },
        { property: "article:published_time", content: post.publishedAt },
        { property: "article:modified_time", content: modified },
        { property: "article:section", content: cat?.name || "Genel" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
        { name: "twitter:image", content: cardUrl },
      ],
      links: [{ rel: "canonical", href: canonical }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(jsonLd),
        },
      ],
    };
  },
  component: PostPage,
  notFoundComponent: () => <NotFoundPage kind="yazı" />,
});

function PostPage() {
  const { post, related, comments, requestedBy } = Route.useLoaderData();
  const { latest } = useSiteLists();
  const cat = getCategory(post.category);
  const author = AUTHORS[post.author as keyof typeof AUTHORS] || AUTHORS.recep;
  const minutes = readTime(post);
  const sidebarLatest = latest.filter((p) => p.slug !== post.slug).slice(0, 4);
  const { html, toc } = useMemo(() => withHeadingIds(post.content), [post.content]);
  const bodyRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const next = related[0] ?? sidebarLatest[0];

  // Paylaşımlarda her zaman kanonik adres (SSR ve tarayıcıda aynı → hidrasyon uyumsuzluğu yok)
  const url = `https://yaolmasaydi.com/${post.slug}`;

  return (
    <SiteLayout>
      <ReadingProgress target={bodyRef} />
      <article>
        {/* Kapak */}
        <div className="relative isolate min-h-[24rem] overflow-hidden md:min-h-[30rem]">
          <Cover
            category={post.category}
            slug={post.slug}
            title={post.title}
            image={post.image}
            mark={false}
            zoomOnHover={false}
            priority
            className="absolute inset-0"
          />
          {/* Metin her görselde okunabilsin diye alttan koyulaşan katman */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" aria-hidden="true" />
          <div className="relative z-10 mx-auto flex min-h-[24rem] max-w-3xl flex-col justify-end px-5 py-10 text-white md:min-h-[30rem] md:py-14">
            <nav aria-label="Sayfa yolu" className="mb-4 flex items-center gap-1.5 text-xs text-white/80">
              <Link to="/" className="transition-colors hover:text-white">
                Anasayfa
              </Link>
              <span aria-hidden="true">/</span>
              <Link to="/kategori/$slug" params={{ slug: post.category }} className="transition-colors hover:text-white">
                {cat?.name || "Kategori"}
              </Link>
            </nav>
            <h1 className="font-display text-3xl leading-tight font-semibold drop-shadow-sm md:text-5xl">{post.title}</h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/85">
              <Link to="/author/$slug" params={{ slug: post.author }} className="flex items-center gap-2.5 font-medium text-white hover:underline">
                <Avatar slug={post.author} size={36} link={false} />
                {author.name}
              </Link>
              <time dateTime={post.publishedAt}>{formatRelativeTr(post.publishedAt)}</time>
              <span className="inline-flex items-center gap-1">
                <IconClock className="size-3.5" />
                {minutes} dk okuma
              </span>
              <a href="#yorumlar" className="hover:underline">
                {comments.length} yorum
              </a>
            </div>
          </div>
        </div>

        <div className="site-wrap grid gap-12 py-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="mx-auto w-full max-w-2xl">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
              <div className="flex flex-wrap items-center gap-2">
                <Link to="/kategori/$slug" params={{ slug: post.category }} className="cat-pill" data-cat={post.category}>
                  {cat?.name}
                </Link>
                {requestedBy ? (
                  <Link
                    to="/oneriler"
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-xs font-semibold text-brand transition-colors hover:bg-brand/15"
                    title="Bu senaryo okurların önerisiyle yazıldı"
                  >
                    Bunu siz istediniz
                    {requestedBy > 1 ? <span className="font-normal opacity-80">· {requestedBy} okur</span> : null}
                  </Link>
                ) : null}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted">Paylaş</span>
                <ShareIcons url={url} title={post.title} />
              </div>
            </div>

            <TableOfContents items={toc} />

            <div ref={bodyRef} className="prose-yo" dangerouslySetInnerHTML={{ __html: html }} />
            <div ref={endRef} aria-hidden="true" />

            <PollBox slug={post.slug} title={post.title} />

            {post.tags.length > 0 ? (
              <div className="mt-10 flex flex-wrap gap-2">
                {post.tags.map((t: string) => (
                  <Link
                    key={t}
                    to="/ara"
                    search={{ q: t }}
                    rel="tag"
                    className="rounded-full border border-line px-3 py-1 text-xs text-dim transition-colors hover:border-fg hover:text-fg"
                  >
                    #{t}
                  </Link>
                ))}
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-paper px-5 py-4">
              <p className="font-display text-sm font-semibold">Beğendiysen arkadaşlarınla paylaş</p>
              <div className="flex flex-wrap items-center gap-3">
                <StoryShareButton slug={post.slug} title={post.title} />
                <ShareIcons url={url} title={post.title} variant="filled" />
              </div>
            </div>

            {/* Yazar */}
            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-line p-5">
              <Avatar slug={post.author} size={60} />
              <div>
                <p className="text-xs text-muted">Yazar</p>
                <Link to="/author/$slug" params={{ slug: author.slug }} className="font-display text-lg font-semibold hover:text-brand">
                  {author.name}
                </Link>
                <p className="text-xs font-medium text-muted">{author.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-dim">{author.bio}</p>
                <Link to="/author/$slug" params={{ slug: author.slug }} className="read-more mt-3">
                  Tüm yazıları <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Benzer yazılar */}
            {related.length > 0 ? (
              <section className="mt-14">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                  <h2 className="font-display text-2xl font-semibold">Benzer yazılar</h2>
                  <Link
                    to="/rastgele"
                    search={{ haric: post.slug }}
                    className="inline-flex items-center gap-2 text-sm font-medium text-dim transition-colors hover:text-brand"
                  >
                    <IconDice className="size-4" />
                    Rastgele bir senaryo oku
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {related.map((p) => {
                    const rCat = getCategory(p.category);
                    const rImg = coverUrl(p.image);
                    return (
                      <Link key={p.slug} to="/$slug" params={{ slug: p.slug }} className="group block">
                        <div className="relative aspect-video overflow-hidden rounded-xl bg-neutral-900">
                          {rImg ? (
                            <img
                              src={rImg}
                              alt=""
                              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                              loading="lazy"
                              decoding="async"
                            />
                          ) : (
                            <span className="cover-art block size-full" data-cat={p.category} />
                          )}
                        </div>
                        <span className="cat-dot mt-3" data-cat={p.category}>
                          {rCat?.name}
                        </span>
                        <h3 className="mt-1 font-display text-base leading-snug font-semibold text-fg line-clamp-2 group-hover:text-brand">
                          {p.title}
                        </h3>
                        <p className="mt-1 text-xs text-muted">
                          {AUTHORS[p.author]?.name || "Recep Aydoğan"} · {formatRelativeTr(p.publishedAt)}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </section>
            ) : null}

            <CommentBox slug={post.slug} comments={comments} />
          </div>

          {/* Sağ sütun */}
          <aside className="space-y-9 lg:sticky lg:top-24 lg:self-start">
            <SidebarSearch />
            <section>
              <h2 className="mb-3 font-display text-lg font-semibold">Takipte kal</h2>
              <SocialLinks />
            </section>
            {sidebarLatest.length > 0 ? (
              <section>
                <h2 className="mb-4 font-display text-lg font-semibold">Son eklenenler</h2>
                <ul className="space-y-4">
                  {sidebarLatest.map((p) => (
                    <MiniPost key={p.slug} post={p} meta={formatRelativeTr(p.publishedAt)} />
                  ))}
                </ul>
              </section>
            ) : null}
            <AwardCard />
          </aside>
        </div>
      </article>
      <NextScenario post={next} sentinel={endRef} />
    </SiteLayout>
  );
}
