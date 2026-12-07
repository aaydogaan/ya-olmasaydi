import { FormEvent, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { IconClose, IconSearch } from "@/components/icons";
import { getCategory } from "@/data/site";
import { searchPostsAction } from "@/lib/public-actions";
import { coverUrl } from "@/lib/utils";

type Result = Awaited<ReturnType<typeof searchPostsAction>>[number];

const SUGGESTIONS = ["Ay", "Elektrik", "Osmanlı", "Müzik", "Arılar", "İnternet"];

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Açılınca odakla, arka plan kaymasını kilitle, ESC ile kapat
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Yazdıkça anlık sonuç (250 ms gecikmeli)
  useEffect(() => {
    const query = q.trim();
    if (query.length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    let cancelled = false;
    const t = setTimeout(async () => {
      try {
        const res = await searchPostsAction({ data: { q: query, limit: 6 } });
        if (!cancelled) setResults(res);
      } catch {
        if (!cancelled) setResults([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [q]);

  if (!open) return null;

  function close() {
    setQ("");
    onClose();
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    close();
    navigate({ to: "/ara", search: { q: query } });
  }

  const query = q.trim();

  return (
    <div
      className="anim-fade-in fixed inset-0 z-50 overflow-y-auto bg-bg/97 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Sitede ara"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div className="mx-auto w-full max-w-2xl px-4 pt-16 pb-12 md:pt-24">
        <div className="mb-5 flex items-center justify-between">
          <p className="font-display text-lg font-semibold">Ne olmasaydı?</p>
          <button
            type="button"
            onClick={close}
            className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-muted hover:bg-paper hover:text-fg"
            aria-label="Aramayı kapat"
          >
            <IconClose className="size-4" />
            <span>Kapat</span>
            <kbd className="ml-1 hidden rounded border border-line px-1.5 text-[0.65rem] sm:inline">ESC</kbd>
          </button>
        </div>

        <form onSubmit={submit} role="search" className="flex items-center gap-3 border-b-2 border-fg pb-3">
          <IconSearch className="size-5 shrink-0 text-muted" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Bir konu yazın…"
            aria-label="Arama"
            autoComplete="off"
            className="min-w-0 flex-1 border-0 bg-transparent font-display text-2xl outline-none placeholder:text-muted"
          />
          {loading ? <span className="size-4 animate-spin rounded-full border-2 border-line border-t-fg" /> : null}
        </form>

        {query.length < 2 ? (
          <div className="mt-6">
            <p className="mb-3 text-sm font-medium text-muted">Popüler aramalar</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setQ(s)}
                  className="rounded-full border border-line px-3.5 py-1.5 text-sm text-dim hover:border-fg hover:text-fg"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : results.length > 0 ? (
          <div className="mt-4">
            <ul className="divide-y divide-line">
              {results.map((p) => {
                const img = coverUrl(p.image);
                return (
                  <li key={p.slug}>
                    <Link
                      to="/$slug"
                      params={{ slug: p.slug }}
                      onClick={close}
                      className="group flex items-center gap-4 py-3"
                    >
                      <div className="size-14 shrink-0 overflow-hidden rounded-lg bg-paper">
                        {img ? <img src={img} alt="" className="size-full object-cover" loading="lazy" /> : null}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-muted">{getCategory(p.category)?.name}</p>
                        <p className="truncate font-display text-base font-semibold group-hover:text-accent">
                          {p.title}
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={submit as any}
              className="mt-4 text-sm font-semibold text-accent hover:underline"
            >
              Tüm sonuçları gör ›
            </button>
          </div>
        ) : !loading ? (
          <p className="mt-6 text-sm text-dim">“{query}” için sonuç bulunamadı.</p>
        ) : null}
      </div>
    </div>
  );
}
