import { Link } from "@tanstack/react-router";
import { AUTHORS, getCategory } from "@/data/site";
import type { PostSummary } from "@/lib/post-format";
import { coverUrl } from "@/lib/utils";

/** Sidebar ve footer listelerindeki küçük görselli yazı satırı */
export function MiniPost({
  post,
  rank,
  meta,
}: {
  post: PostSummary;
  /** Görselin köşesinde sıra numarası göstermek için */
  rank?: number;
  /** Başlığın altındaki küçük satır; verilmezse yazar adı */
  meta?: string;
}) {
  const cat = getCategory(post.category);
  const img = coverUrl(post.image);
  return (
    <li className="flex items-center gap-3">
      <Link
        to="/$slug"
        params={{ slug: post.slug }}
        tabIndex={-1}
        aria-hidden="true"
        className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-neutral-900"
      >
        {img ? (
          <img src={img} alt="" className="size-full object-cover" loading="lazy" decoding="async" />
        ) : (
          <span className="cover-art block size-full" data-cat={post.category} />
        )}
        {rank ? (
          <span className="absolute top-1 left-1 flex size-5 items-center justify-center rounded-full bg-white text-[0.65rem] font-bold text-fg shadow-sm">
            {rank}
          </span>
        ) : null}
      </Link>
      <div className="min-w-0 flex-1">
        <span className="cat-dot" data-cat={post.category}>
          {cat?.name}
        </span>
        <Link
          to="/$slug"
          params={{ slug: post.slug }}
          className="mt-0.5 block font-display text-[0.9rem] leading-snug font-semibold text-fg line-clamp-2 hover:text-brand"
        >
          {post.title}
        </Link>
        <p className="mt-0.5 text-[0.75rem] text-muted">
          {meta ?? AUTHORS[post.author]?.name ?? "Recep Aydoğan"}
        </p>
      </div>
    </li>
  );
}
