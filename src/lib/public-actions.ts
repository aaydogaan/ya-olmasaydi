import { createServerFn } from "@tanstack/react-start";
import { getAdminPost } from "./admin-db";
import { getPost } from "@/data/posts";
import { getCategory, type AuthorSlug, type CategorySlug } from "@/data/site";
import { normalizeContentHtml, plainExcerpt } from "./content-html";
import { getAllPublicPosts, getSiteLists, searchPublicPosts, type PublicPost } from "./public-posts";
import type { CommentItem } from "./post-format";
import { getApprovedComments } from "./comments-db";

type RawComment = { slug?: string; author?: string; content?: string; date: string };

/** Yazının (eski WordPress) yorumları; dosyanın tamamı sadece sunucuda kalır */
async function getPostComments(slug: string): Promise<CommentItem[]> {
  const { default: all } = (await import("@/data/wp-comments.json")) as { default: RawComment[] };
  const key = slug.trim().toLowerCase();
  return all
    .filter((c) => (c.slug || "").trim().toLowerCase() === key && c.content?.trim())
    .map((c) => ({ name: c.author || "Ziyaretçi", text: c.content!.trim(), at: c.date }))
    .sort((a, b) => b.at.localeCompare(a.at));
}

async function withTimeout<T>(promise: Promise<T>, ms = 1500): Promise<T | null> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<null>((resolve) => {
    timer = setTimeout(() => resolve(null), ms);
  });
  try {
    return await Promise.race([promise, timeout]);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function pickRelated(all: PublicPost[], slug: string, category: string, n = 4) {
  const others = all.filter((p) => p.slug !== slug);
  const same = others.filter((p) => p.category === category);
  const diff = others.filter((p) => p.category !== category);
  return [...same, ...diff].slice(0, n);
}

export const getPublicPostAction = createServerFn({ method: "GET" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const all = await getAllPublicPosts();
    const meta = all.find((p) => p.slug === slug);

    let post: (PublicPost & { content: string }) | null = null;
    try {
      const dbPost: any = await withTimeout(getAdminPost(slug));
      if (dbPost && dbPost.is_published) {
        const content = normalizeContentHtml(dbPost.content);
        const excerpt = dbPost.excerpt || meta?.excerpt || plainExcerpt(content, 180);
        post = {
          ...(meta ?? {}),
          slug: dbPost.slug,
          title: dbPost.title,
          category: (getCategory(dbPost.category_slug)
            ? dbPost.category_slug
            : meta?.category || "gunluk-yasam") as CategorySlug,
          author: (dbPost.author_slug === "selman" ? "selman" : "recep") as AuthorSlug,
          publishedAt: dbPost.published_at
            ? new Date(dbPost.published_at).toISOString().slice(0, 10)
            : meta?.publishedAt || new Date().toISOString().slice(0, 10),
          updatedAt: dbPost.updated_at
            ? new Date(dbPost.updated_at).toISOString().slice(0, 10)
            : undefined,
          comments: Number(dbPost.comment_count || 0),
          excerpt,
          image: dbPost.cover_image || meta?.image || null,
          tags: Array.isArray(dbPost.tags) ? dbPost.tags.filter(Boolean) : meta?.tags || [],
          content,
          seo: {
            title: dbPost.seo_title || meta?.seo?.title || dbPost.title,
            description: dbPost.seo_description || meta?.seo?.description || excerpt,
            focus_keyword: dbPost.seo_focus_keyword || undefined,
          },
        } as PublicPost & { content: string; updatedAt?: string };
      }
    } catch (e) {
      console.error("Error fetching post from DB:", e);
    }

    if (!post) {
      // Statik yedek (gövde sadece sunucuda tutulur)
      const staticPost = getPost(slug);
      if (!staticPost) return null;
      const { POST_CONTENT } = await import("@/data/posts-content.server");
      const { content: _c, ...rest } = staticPost;
      post = { ...rest, content: normalizeContentHtml(POST_CONTENT[slug] ?? "") };
    }

    const [legacy, fresh] = await Promise.all([getPostComments(post.slug), getApprovedComments(post.slug)]);
    const comments = [...fresh, ...legacy].sort((a, b) => b.at.localeCompare(a.at));
    return { post, comments, related: pickRelated(all, post.slug, post.category) };
  });

export const getPublicAllPostsAction = createServerFn({ method: "GET" }).handler(async () => {
  return await getAllPublicPosts();
});

export const getCategoryPostsAction = createServerFn({ method: "GET" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const all = await getAllPublicPosts();
    return all.filter((p) => p.category === slug);
  });

export const getAuthorPostsAction = createServerFn({ method: "GET" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const all = await getAllPublicPosts();
    return all.filter((p) => p.author === slug);
  });

export const searchPostsAction = createServerFn({ method: "GET" })
  .validator((input: { q: string; limit?: number }) => ({
    q: String(input?.q ?? "").slice(0, 100),
    limit: Math.min(Math.max(Number(input?.limit) || 50, 1), 50),
  }))
  .handler(async ({ data }) => {
    return await searchPublicPosts(data.q, data.limit);
  });

/** Slider, sidebar ve footer listeleri (DB + statik yedek, hafif özetler) */
export const getSiteListsAction = createServerFn({ method: "GET" }).handler(async () => {
  return await getSiteLists();
});

/** "Beni şaşırt": rastgele bir yazının adresi. `exclude` o an okunan yazıyı dışarıda bırakır. */
export const getRandomPostSlugAction = createServerFn({ method: "GET" })
  .validator((exclude: string | undefined) => exclude)
  .handler(async ({ data: exclude }) => {
    const all = (await getAllPublicPosts()).filter((p) => p.slug !== exclude);
    if (all.length === 0) return null;
    return all[Math.floor(Math.random() * all.length)].slug;
  });
