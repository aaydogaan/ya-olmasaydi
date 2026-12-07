/**
 * Sitenin tek yazı kaynağı (SADECE sunucu tarafı; server function
 * handler'larından çağrılır).
 *
 * Veritabanı (admin panelinden yönetilen yazılar) esas alınır; DB'de
 * olmayan statik yazılar yedek olarak eklenir. Böylece anasayfa, kategori,
 * yazar, arama ve sitemap hep aynı listeyi görür. 60 sn bellekte tutulur;
 * admin kaydet/sil işlemleri önbelleği temizler.
 */
import { POSTS, type Post } from "@/data/posts";
import { CATEGORIES, AUTHORS, type AuthorSlug, type CategorySlug } from "@/data/site";
import { getPool } from "./admin-db";
import { plainExcerpt } from "./content-html";
import type { PostSummary } from "./post-format";

export type PublicPost = Omit<Post, "content">;

const TTL_MS = 60_000;
const DB_TIMEOUT_MS = 2500;

let cache: { at: number; posts: PublicPost[] } | null = null;

export function invalidatePublicPosts() {
  cache = null;
}

const KNOWN_CATEGORIES = new Set(CATEGORIES.map((c) => c.slug));

async function fetchDbPosts(): Promise<PublicPost[] | null> {
  const pool = getPool();
  if (!pool) return null;
  const run = (async () => {
    const res = await pool.query(`
      SELECT DISTINCT ON (p.id)
             p.id, p.slug, p.title, p.excerpt, p.cover_image, p.published_at, p.updated_at,
             p.comment_count, p.seo_title, p.seo_description, p.seo_focus_keyword,
             c.slug AS category_slug, a.slug AS author_slug,
             left(p.content, 6000) AS content_head,
             coalesce(array_length(regexp_split_to_array(
               trim(regexp_replace(coalesce(p.content, ''), '<[^>]+>', ' ', 'g')), '\\s+'), 1), 0)
               AS word_count,
             COALESCE((SELECT json_agg(pt.tag) FROM post_tags pt WHERE pt.post_id = p.id), '[]'::json) AS tags
      FROM posts p
      LEFT JOIN post_categories pc ON pc.post_id = p.id
      LEFT JOIN categories c ON c.id = pc.category_id
      LEFT JOIN authors a ON a.id = p.author_id
      WHERE p.is_published = true
      ORDER BY p.id, c.slug
    `);
    return res.rows;
  })();
  const timeout = new Promise<null>((r) => setTimeout(() => r(null), DB_TIMEOUT_MS));
  const rows = await Promise.race([run, timeout]).catch((e) => {
    console.error("[public-posts] DB okunamadı:", e?.message || e);
    return null;
  });
  if (!rows) return null;

  const staticBySlug = new Map(POSTS.map((p) => [p.slug, p]));
  return rows.map((r: any): PublicPost => {
    const st = staticBySlug.get(r.slug);
    const category = (
      KNOWN_CATEGORIES.has(r.category_slug) ? r.category_slug : st?.category || "gunluk-yasam"
    ) as CategorySlug;
    const author = (r.author_slug === "selman" ? "selman" : "recep") as AuthorSlug;
    const excerpt =
      (r.excerpt && String(r.excerpt).trim()) || st?.excerpt || plainExcerpt(r.content_head, 180);
    return {
      slug: r.slug,
      title: r.title,
      category,
      author,
      publishedAt: r.published_at
        ? new Date(r.published_at).toISOString().slice(0, 10)
        : new Date().toISOString().slice(0, 10),
      updatedAt: r.updated_at ? new Date(r.updated_at).toISOString().slice(0, 10) : undefined,
      comments: Number(r.comment_count || 0),
      excerpt,
      image: r.cover_image || st?.image || null,
      tags: Array.isArray(r.tags) ? r.tags.filter(Boolean) : st?.tags || [],
      hero: st?.hero,
      readMinutes: Math.max(2, Math.round(Number(r.word_count || 0) / 180)),
      seo: {
        title: r.seo_title || st?.seo?.title || r.title,
        description: r.seo_description || st?.seo?.description || excerpt,
        focus_keyword: r.seo_focus_keyword || undefined,
      },
    };
  });
}

const byDate = (a: PublicPost, b: PublicPost) => b.publishedAt.localeCompare(a.publishedAt);

/** Yayındaki tüm yazılar (gövdesiz), yeniden eskiye */
export async function getAllPublicPosts(): Promise<PublicPost[]> {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.posts;

  const db = await fetchDbPosts();
  let posts: PublicPost[];
  if (db && db.length > 0) {
    const seen = new Set(db.map((p) => p.slug));
    const extra = POSTS.filter((p) => !seen.has(p.slug)).map(({ content: _c, ...rest }) => rest);
    posts = [...db, ...extra];
  } else {
    posts = POSTS.map(({ content: _c, ...rest }) => rest);
  }
  posts.sort(byDate);
  // DB okunamadıysa kısa süre önbellekle ki her istek 2.5 sn beklemesin
  cache = { at: db ? Date.now() : Date.now() - TTL_MS + 10_000, posts };
  return posts;
}

/** Türkçe karakter ve büyük/küçük harf duyarsız karşılaştırma için */
export function foldTr(s: string) {
  return s
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/â/g, "a")
    .replace(/î/g, "i")
    .replace(/û/g, "u");
}

export async function searchPublicPosts(q: string, limit = 50): Promise<PublicPost[]> {
  const terms = foldTr(q).split(/\s+/).filter((t) => t.length > 1);
  if (terms.length === 0) return [];
  const posts = await getAllPublicPosts();
  const scored = posts
    .map((p) => {
      const title = foldTr(p.title);
      const cat = foldTr(CATEGORIES.find((c) => c.slug === p.category)?.name ?? "");
      const rest = foldTr(`${p.excerpt} ${p.tags.join(" ")} ${AUTHORS[p.author]?.name ?? ""}`);
      let score = 0;
      for (const t of terms) {
        if (title.includes(t)) score += 10;
        else if (cat.includes(t)) score += 4;
        else if (rest.includes(t)) score += 2;
        else return { p, score: 0 };
      }
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || byDate(a.p, b.p));
  return scored.slice(0, limit).map((x) => x.p);
}

export type SiteLists = {
  slides: PostSummary[];
  featured: PostSummary[];
  latest: PostSummary[];
  editorPicks: PostSummary[];
  liked: PostSummary[];
};

const summarize = (p: PublicPost): PostSummary => ({
  slug: p.slug,
  title: p.title,
  category: p.category,
  author: p.author,
  publishedAt: p.publishedAt,
  image: p.image ?? null,
  readMinutes: p.readMinutes,
});

/** Güne göre sabit karıştırma: aynı gün herkes aynı sırayı görür */
function dailyShuffle<T>(arr: T[]): T[] {
  const day = new Date().toISOString().slice(0, 10);
  let seed = 0;
  for (const ch of day) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Slider, sidebar ve footer listeleri. Admin panelinden eklenen yazılar da
 * buraya otomatik girer (statik POSTS listesine bağlı değil).
 */
export async function getSiteLists(): Promise<SiteLists> {
  const posts = await getAllPublicPosts(); // yeniden eskiye
  const withImage = posts.filter((p) => p.image);
  const popular = [...posts].sort((a, b) => b.comments - a.comments || byDate(a, b));
  const flagged = posts.filter((p) => p.hero);
  const picks = (flagged.length >= 3 ? flagged : posts.slice(4)).slice(0, 3);
  return {
    slides: dailyShuffle(withImage.length > 0 ? withImage : posts).slice(0, 14).map(summarize),
    featured: popular.slice(0, 4).map(summarize),
    latest: posts.slice(0, 4).map(summarize),
    editorPicks: picks.map(summarize),
    liked: popular.slice(4, 7).map(summarize),
  };
}
