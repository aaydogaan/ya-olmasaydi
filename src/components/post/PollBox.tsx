import { useEffect, useState } from "react";
import { getPollAction, votePollAction } from "@/lib/interaction-actions";
import { POLL_OPTIONS, pollQuestion, type PollResult } from "@/lib/poll";
import { cn } from "@/lib/utils";

const VOTER_KEY = "yo-voter";
const votedKey = (slug: string) => `yo-anket:${slug}`;

/** Ziyaretçiye özel rastgele kimlik (sadece bu tarayıcıda, tekrar oy vermeyi önlemek için) */
function voterId(): string {
  try {
    let id = localStorage.getItem(VOTER_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(VOTER_KEY, id);
    }
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

/** Yazı sonu tek soruluk anket. Oy verince sonuçlar yüzde olarak görünür. */
export function PollBox({ slug, title }: { slug: string; title: string }) {
  const [mine, setMine] = useState<number | null>(null);
  const [result, setResult] = useState<PollResult | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    setMine(null);
    setResult(null);
    setError(null);
    try {
      const saved = localStorage.getItem(votedKey(slug));
      if (saved !== null) setMine(Number(saved));
    } catch {
      /* yok say */
    }
    getPollAction({ data: slug })
      .then((r) => alive && setResult(r))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [slug]);

  async function vote(choice: number) {
    if (sending) return;
    setSending(true);
    setError(null);
    try {
      const res = await votePollAction({ data: { slug, choice, voter: voterId() } });
      if (res.ok && res.result) {
        setMine(choice);
        setResult(res.result);
        try {
          localStorage.setItem(votedKey(slug), String(choice));
        } catch {
          /* yok say */
        }
      } else setError(res.message ?? "Oyun kaydedilemedi.");
    } catch {
      setError("Bağlantı kurulamadı, tekrar dene.");
    } finally {
      setSending(false);
    }
  }

  const showResults = mine !== null && result !== null;

  return (
    <section className="mt-10 rounded-2xl border border-line bg-paper p-6" aria-labelledby="anket-soru">
      <p className="text-xs font-semibold text-brand">Senin fikrin</p>
      <h2 id="anket-soru" className="mt-1 font-display text-xl font-semibold text-fg">
        {pollQuestion(title)}
      </h2>

      <div className="mt-5 space-y-2.5">
        {POLL_OPTIONS.map((label, i) => {
          const count = result?.counts[i] ?? 0;
          const pct = result && result.total > 0 ? Math.round((count / result.total) * 100) : 0;
          return showResults ? (
            <div
              key={label}
              className={cn(
                "relative overflow-hidden rounded-xl border bg-bg px-4 py-3",
                mine === i ? "border-brand" : "border-line",
              )}
            >
              <div
                className={cn("absolute inset-y-0 left-0 transition-[width] duration-700", mine === i ? "bg-brand/15" : "bg-line")}
                style={{ width: `${pct}%` }}
                aria-hidden="true"
              />
              <div className="relative flex items-center justify-between gap-3 text-sm">
                <span className={cn("text-fg", mine === i && "font-semibold")}>
                  {label}
                  {mine === i ? <span className="ml-2 text-xs font-normal text-muted">(senin oyun)</span> : null}
                </span>
                <span className="font-display font-semibold text-fg">%{pct}</span>
              </div>
            </div>
          ) : (
            <button
              key={label}
              type="button"
              disabled={sending}
              onClick={() => vote(i)}
              className="block w-full rounded-xl border border-line bg-bg px-4 py-3 text-left text-sm text-fg transition-colors hover:border-fg disabled:opacity-60"
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <span>
          {showResults
            ? `${result.total} kişi oy verdi`
            : result && result.total > 0
              ? `${result.total} kişi oy verdi. Sonuçları görmek için sen de seç.`
              : "İlk oyu sen ver."}
        </span>
        {showResults ? (
          <button type="button" onClick={() => setMine(null)} className="underline hover:text-fg">
            Oyumu değiştir
          </button>
        ) : null}
      </div>
      {error ? (
        <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}
    </section>
  );
}
