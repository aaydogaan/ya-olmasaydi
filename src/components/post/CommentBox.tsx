import WP_COMMENTS from "@/data/wp-comments.json";
import { SITE } from "@/data/site";

type CommentItem = { name: string; text: string; at: string };

/**
 * Yorumlar: eski WordPress yorumları salt okunur gösterilir. Yeni yorum
 * sistemi (moderasyonlu) gelene kadar yorum gönderme kapalı; daha önce
 * yorumlar sadece yazanın tarayıcısına kaydediliyor, kimse görmüyordu.
 */
export function CommentBox({ slug }: { slug: string; seed?: number }) {
  const normalizedSlug = (slug || "").trim().toLowerCase();
  const comments: CommentItem[] = (WP_COMMENTS as { slug?: string; author?: string; content?: string; date: string }[])
    .filter((c) => (c.slug || "").trim().toLowerCase() === normalizedSlug && c.content?.trim())
    .map((c) => ({ name: c.author || "Ziyaretçi", text: c.content!.trim(), at: c.date }))
    .sort((a, b) => b.at.localeCompare(a.at));

  return (
    <section className="mt-12 border-t border-line pt-10" aria-labelledby="yorumlar">
      <h2 id="yorumlar" className="font-display text-2xl font-semibold">
        {comments.length > 0 ? `${comments.length} Yorum` : "Yorumlar"}
      </h2>

      <div className="mt-5 rounded-xl border border-line bg-paper p-4 text-sm text-dim">
        Yorum yapma özelliği yakında açılıyor. Düşüncelerini şimdilik{" "}
        <a href={SITE.social.instagram} target="_blank" rel="noreferrer" className="font-medium text-accent hover:underline">
          Instagram
        </a>{" "}
        üzerinden bizimle paylaşabilirsin.
      </div>

      {comments.length > 0 ? (
        <ul className="mt-6 space-y-4">
          {comments.map((c, i) => (
            <li key={i} className="rounded-xl border border-line/60 bg-bg p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-sm font-semibold text-fg">{c.name}</p>
                {c.at ? (
                  <time dateTime={c.at.slice(0, 10)} className="text-[0.7rem] text-muted">
                    {new Date(c.at.replace(" ", "T")).toLocaleDateString("tr-TR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                ) : null}
              </div>
              <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-dim">{c.text}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
