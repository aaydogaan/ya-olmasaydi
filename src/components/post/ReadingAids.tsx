import { useEffect, useState, type RefObject } from "react";
import { Link } from "@tanstack/react-router";
import { IconClose } from "@/components/icons";
import { getCategory } from "@/data/site";
import { coverUrl } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* İçindekiler: yazıdaki h2 başlıklarına kimlik ekler ve listeler      */
/* ------------------------------------------------------------------ */

export type TocItem = { id: string; text: string };

const stripTags = (s: string) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

const TR_MAP: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };

function slugify(text: string) {
  return (
    text
      .toLocaleLowerCase("tr")
      .replace(/[çğıöşüâîû]/g, (c) => TR_MAP[c] ?? c)
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "bolum"
  );
}

/** İçerikteki h2'lere kimlik ekler; SSR ve tarayıcıda aynı sonucu verir */
export function withHeadingIds(html: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const out = html.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi, (whole, attrs: string | undefined, inner: string) => {
    const text = stripTags(inner);
    if (!text) return whole;
    const existing = attrs?.match(/\sid=["']([^"']+)["']/i)?.[1];
    let id = existing || slugify(text);
    if (!existing) {
      let n = 2;
      const base = id;
      while (used.has(id)) id = `${base}-${n++}`;
    }
    used.add(id);
    toc.push({ id, text });
    return existing ? whole : `<h2${attrs ?? ""} id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

export function TableOfContents({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState(false);
  if (items.length < 3) return null;
  const visible = open ? items : items.slice(0, 4);
  return (
    <nav aria-label="Bu yazıda" className="mb-8 rounded-2xl border border-line bg-paper px-5 py-4">
      <p className="text-xs font-semibold tracking-wide text-muted uppercase">Bu yazıda</p>
      <ol className="mt-2 space-y-1.5">
        {visible.map((it, i) => (
          <li key={it.id} className="flex gap-2.5 text-sm">
            <span className="w-5 shrink-0 text-right font-semibold tabular-nums text-brand">{i + 1}</span>
            <a href={`#${it.id}`} className="text-dim transition-colors hover:text-fg">
              {it.text}
            </a>
          </li>
        ))}
      </ol>
      {items.length > 4 ? (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="mt-2 ml-7.5 text-xs font-semibold text-brand hover:underline"
        >
          {open ? "Daha az göster" : `${items.length - 4} bölüm daha`}
        </button>
      ) : null}
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Okuma ilerleme çubuğu                                               */
/* ------------------------------------------------------------------ */

export function ReadingProgress({ target }: { target: RefObject<HTMLElement | null> }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = target.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const done = -rect.top + window.innerHeight * 0.2;
      setPct(total > 0 ? Math.min(100, Math.max(0, (done / total) * 100)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]" aria-hidden="true">
      <div className="h-full bg-brand transition-[width] duration-150 ease-out" style={{ width: `${pct}%` }} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Yazı bitince alttan gelen "Sıradaki senaryo" kartı                  */
/* ------------------------------------------------------------------ */

type NextPost = { slug: string; title: string; category: string; image?: string | null };

export function NextScenario({ post, sentinel }: { post: NextPost | undefined; sentinel: RefObject<HTMLElement | null> }) {
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);

  // Yazı değişince kart sıfırlansın
  useEffect(() => {
    setClosed(false);
    setShow(false);
  }, [post?.slug]);

  useEffect(() => {
    const el = sentinel.current;
    if (!el || !post) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        // Yazının sonu ekrana girdiğinde ya da geçildiğinde göster
        setShow(entry.isIntersecting || entry.boundingClientRect.top < 0);
      },
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [sentinel, post]);

  if (!post || closed) return null;
  const img = coverUrl(post.image);

  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-40 transition-all duration-300 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[22rem] ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
      aria-hidden={!show}
    >
      <div className="relative overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl">
        <button
          type="button"
          onClick={() => setClosed(true)}
          aria-label="Kapat"
          tabIndex={show ? 0 : -1}
          className="absolute top-2 right-2 z-10 flex size-7 items-center justify-center rounded-full bg-bg/80 text-muted backdrop-blur hover:text-fg"
        >
          <IconClose className="size-3.5" />
        </button>
        <Link to="/$slug" params={{ slug: post.slug }} tabIndex={show ? 0 : -1} className="group flex items-center gap-3 p-3 pr-10">
          <div className="size-16 shrink-0 overflow-hidden rounded-xl bg-paper">
            {img ? (
              <img src={img} alt="" className="size-full object-cover" loading="lazy" />
            ) : (
              <span className="cover-art block size-full" data-cat={post.category} />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-[0.7rem] font-semibold tracking-wide text-brand uppercase">Sıradaki senaryo</p>
            <p className="mt-0.5 line-clamp-2 font-display text-sm leading-snug font-semibold group-hover:text-brand">
              {post.title}
            </p>
            <p className="mt-0.5 text-[0.7rem] text-muted">{getCategory(post.category)?.name}</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
