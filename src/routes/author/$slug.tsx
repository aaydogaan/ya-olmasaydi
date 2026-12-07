import React from "react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Avatar } from "@/components/post/Avatar";
import { PostCard } from "@/components/post/PostCard";
import { getAuthorPostsAction } from "@/lib/public-actions";
import { AUTHORS, type AuthorSlug } from "@/data/site";
import { clampDescription } from "@/lib/seo";

export const Route = createFileRoute("/author/$slug")({
  loader: async ({ params }) => {
    const author = AUTHORS[params.slug as AuthorSlug];
    if (!author) throw notFound();
    const posts = await getAuthorPostsAction({ data: author.slug });
    return { author, posts };
  },
  head: ({ loaderData }) => {
    const author = loaderData?.author;
    if (!author) return {};
    const posts = loaderData?.posts ?? [];
    const url = `https://yaolmasaydi.com/author/${author.slug}`;
    const description = clampDescription(
      `${author.name} (${author.role}) tarafından yazılan ${posts.length} "ya olmasaydı" senaryosu. ${author.bio}`,
    );
    return {
      meta: [
        { title: `${author.name} Yazıları - Ya Olmasaydı` },
        {
          name: "description",
          content: description,
        },
        { property: "og:title", content: `${author.name} Yazıları - Ya Olmasaydı` },
        {
          property: "og:description",
          content: description,
        },
        {
          property: "og:url",
          content: `https://yaolmasaydi.com/author/${author.slug}`,
        },
        { property: "og:type", content: "profile" },
        {
          property: "og:image",
          content: `https://yaolmasaydi.com${author.avatar}`,
        },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: `${author.name} Yazıları - Ya Olmasaydı` },
        {
          name: "twitter:description",
          content: description,
        },
        {
          name: "twitter:image",
          content: `https://yaolmasaydi.com${author.avatar}`,
        },
      ],
      links: [{ rel: "canonical", href: `https://yaolmasaydi.com/author/${author.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "ProfilePage",
                url,
                mainEntity: {
                  "@type": "Person",
                  "@id": `${url}#person`,
                  url,
                  sameAs: author.sameAs,
                  name: author.name,
                  jobTitle: author.role,
                  description: author.bio,
                  image: `https://yaolmasaydi.com${author.avatar}`,
                  worksFor: { "@id": "https://yaolmasaydi.com/#organization" },
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Anasayfa",
                    item: "https://yaolmasaydi.com/",
                  },
                  { "@type": "ListItem", position: 2, name: author.name, item: url },
                ],
              },
            ],
          }),
        },
      ],
    };
  },
  component: AuthorPage,
});

function AuthorPage() {
  const { author, posts } = Route.useLoaderData();
  return (
    <SiteLayout>
      <header className="border-b border-line bg-paper py-12">
        <div className="site-wrap flex flex-col items-center text-center">
          <Avatar slug={author.slug} size={80} link={false} />
          <h1 className="mt-4 font-display text-3xl font-semibold">{author.name}</h1>
          <p className="mt-1 text-sm text-muted">{author.role}</p>
          <p className="mt-3 max-w-lg text-sm text-dim">{author.bio}</p>
          <p className="mt-2 text-xs text-muted">{posts.length} yazı</p>
        </div>
      </header>
      <div className="site-wrap grid gap-8 py-10 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
    </SiteLayout>
  );
}
