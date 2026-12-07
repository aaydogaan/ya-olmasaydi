import type { AuthorSlug, CategorySlug } from "@/data/site";

/**
 * Tarayıcıda da kullanılabilen yazı tipleri ve biçimlendirme yardımcıları.
 * Büyük POSTS listesini (src/data/posts.ts) içermez; bileşenler buradan
 * import etmeli ki o liste tarayıcı paketine girmesin.
 */

export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  category: CategorySlug;
  author: AuthorSlug;
  publishedAt: string;
  /** Son güncelleme (YYYY-MM-DD); sitemap lastmod ve dateModified için */
  updatedAt?: string;
  comments: number;
  excerpt: string;
  image?: string | null;
  /** Yazı gövdesi. Statik yazılarda burada YOK; sunucuda
   *  src/data/posts-content.server.ts'den yüklenir (bkz. getPublicPostAction). */
  content?: ContentBlock[] | string;
  /** Önceden hesaplanmış okuma süresi (dk) */
  readMinutes?: number;
  tags: string[];
  hero?: boolean;
  homepage?: boolean;
  seo?: {
    title: string;
    description: string;
    focus_keyword?: string;
  };
};

/** Liste bileşenleri (slider, sidebar, footer) için hafif yazı özeti */
export type PostSummary = Pick<
  Post,
  "slug" | "title" | "category" | "author" | "publishedAt" | "image" | "readMinutes"
>;

export type CommentItem = { name: string; text: string; at: string };

export function readTime(post: Pick<Post, "readMinutes" | "content">) {
  if (post.readMinutes) return post.readMinutes;
  if (typeof post.content === "string") {
    const text = post.content.replace(/<[^>]*>/g, " ");
    const words = text.split(/\s+/).filter(Boolean).length;
    return Math.max(2, Math.round(words / 180));
  }
  const words = (Array.isArray(post.content) ? post.content : [])
    .map((b) => b.text)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(2, Math.round(words / 180));
}

export function formatRelativeTr(iso: string, now = new Date()) {
  const then = new Date(iso + "T12:00:00");
  const diff = now.getTime() - then.getTime();
  const days = Math.max(0, Math.floor(diff / 86400000));
  if (days < 1) return "Bugün";
  if (days < 7) return `${days} gün önce`;
  const months = Math.floor(days / 30);
  if (months < 1) return `${Math.floor(days / 7)} hafta önce`;
  if (months < 12) return `${months} ay önce`;
  const years = Math.floor(months / 12);
  return `${years} yıl önce`;
}
