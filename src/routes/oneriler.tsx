import { useEffect, useState } from "react";
import { Link, createFileRoute, useRouter } from "@tanstack/react-router";
import { IconVote } from "@/components/icons";
import { PageHeader } from "@/components/PageHeader";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SidebarSearch } from "@/components/home/SidebarSearch";
import { getPublicSuggestionsAction, voteSuggestionAction, type PublicSuggestion } from "@/lib/interaction-actions";
import { cn } from "@/lib/utils";
import { readVotedSuggestions, saveVotedSuggestions, voterId } from "@/lib/voter";

export const Route = createFileRoute("/oneriler")({
  loader: () => getPublicSuggestionsAction(),
  staleTime: 15_000,
  head: () => ({
    meta: [
      { title: "En çok istenen senaryolar - Ya Olmasaydı" },
      {
        name: "description",
        content:
          "Okurların görmek istediği \"ya olmasaydı\" senaryoları. Beğendiğin konuya oy ver, en çok oy alanı biz yazalım.",
      },
      { property: "og:title", content: "En çok istenen senaryolar - Ya Olmasaydı" },
      { property: "og:url", content: "https://yaolmasaydi.com/oneriler" },
    ],
    links: [{ rel: "canonical", href: "https://yaolmasaydi.com/oneriler" }],
  }),
  component: SuggestionsBoard,
});

function SuggestionsBoard() {
  const data = Route.useLoaderData();
  const router = useRouter();
  const [tab, setTab] = useState<"open" | "done">("open");
  const [voted, setVoted] = useState<Set<number>>(new Set());
  const [votes, setVotes] = useState<Record<number, number>>({});
  const [busy, setBusy] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => setVoted(readVotedSuggestions()), []);

  // Pano yenilenince (ör. yeni öneri sonrası) sunucudan gelen sayılar ve kayıtlı oylar esas alınsın
  useEffect(() => {
    setVotes({});
    setVoted(readVotedSuggestions());
  }, [data]);

  async function toggle(s: PublicSuggestion) {
    if (busy) return;
    const on = !voted.has(s.id);
    setBusy(s.id);
    setError(null);
    try {
      const res = await voteSuggestionAction({ data: { id: s.id, voter: voterId(), on } });
      if (!res.ok) {
        setError(res.message ?? "Oyun kaydedilemedi.");
        return;
      }
      const next = new Set(voted);
      if (on) next.add(s.id);
      else next.delete(s.id);
      setVoted(next);
      setVotes((v) => ({ ...v, [s.id]: res.votes ?? s.votes }));
      saveVotedSuggestions(next);
    } catch {
      setError("Bağlantı sorunu oldu, tekrar dener misin?");
    } finally {
      setBusy(null);
    }
  }

  const list = tab === "open" ? data.open : data.done;
  const voteOf = (s: PublicSuggestion) => votes[s.id] ?? s.votes;
  // Sıra sunucudan gelir; oy verirken satırlar yer değiştirip kaçmasın diye burada yeniden sıralanmaz
  const sorted = list;

  return (
    <SiteLayout>
      <PageHeader title="En çok istenen senaryolar" kicker="Okurlar seçiyor" />
      <div className="site-wrap grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <p className="max-w-2xl text-dim">
            Burada okurların görmek istediği konular var. Beğendiğine oy ver, en çok oy alanları sırayla yazıyoruz.
            Yazılan senaryolar "Bunu siz istediniz" etiketiyle yayınlanıyor.
          </p>

          <div className="mt-6 flex w-fit items-center gap-1 rounded-full bg-paper p-1" role="tablist">
            {(
              [
                ["open", `Oylamada (${data.open.length})`],
                ["done", `Yazıldı (${data.done.length})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm transition-colors",
                  tab === key ? "bg-bg font-semibold text-fg shadow-sm" : "text-muted hover:text-fg",
                )}
              >
                {label}
              </button>
            ))}
          </div>

          {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

          {sorted.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-line px-6 py-14 text-center">
              <p className="font-display text-lg font-semibold">
                {tab === "open" ? "Henüz öneri yok, ilk sen ol!" : "Okur isteğiyle yazılan senaryolar burada görünecek."}
              </p>
              {tab === "open" ? (
                <p className="mt-1 text-sm text-muted">Yandaki kutuya aklındaki konuyu yazman yeterli.</p>
              ) : null}
            </div>
          ) : (
            <ol className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line">
              {sorted.map((s, i) => {
                const mine = voted.has(s.id);
                const n = voteOf(s);
                return (
                  <li key={s.id} className="flex items-center gap-4 bg-bg px-4 py-3.5 sm:px-5">
                    {tab === "open" ? (
                      <button
                        type="button"
                        onClick={() => toggle(s)}
                        disabled={busy === s.id}
                        aria-pressed={mine}
                        aria-label={mine ? `${s.title} oyunu geri al` : `${s.title} için oy ver`}
                        className={cn(
                          "flex w-14 shrink-0 flex-col items-center rounded-xl border py-1.5 transition-colors disabled:opacity-60",
                          mine
                            ? "border-brand bg-brand text-white"
                            : "border-line text-dim hover:border-brand hover:text-brand",
                        )}
                      >
                        <IconVote className="size-4" />
                        <span className="text-sm font-semibold tabular-nums">{n}</span>
                      </button>
                    ) : (
                      <span className="flex w-14 shrink-0 flex-col items-center rounded-xl bg-paper py-1.5 text-dim">
                        <span className="text-sm font-semibold tabular-nums">{n}</span>
                        <span className="text-[0.6rem]">istek</span>
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      {tab === "open" && i < 3 && n > 1 ? (
                        <p className="text-[0.7rem] font-semibold tracking-wide text-brand uppercase">#{i + 1} en çok istenen</p>
                      ) : null}
                      {s.postSlug ? (
                        <Link
                          to="/$slug"
                          params={{ slug: s.postSlug }}
                          className="font-display text-base font-semibold hover:text-brand sm:text-lg"
                        >
                          {s.title}
                        </Link>
                      ) : (
                        <p className="font-display text-base font-semibold sm:text-lg">{s.title}</p>
                      )}
                    </div>
                    {s.status === "planned" ? (
                      <span className="shrink-0 rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">
                        Sırada
                      </span>
                    ) : null}
                    {s.status === "done" && s.postSlug ? (
                      <Link
                        to="/$slug"
                        params={{ slug: s.postSlug }}
                        className="shrink-0 text-sm font-semibold text-brand hover:underline"
                      >
                        Oku ›
                      </Link>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-line p-5">
            <SidebarSearch onSuggested={() => router.invalidate()} />
          </div>
        </aside>
      </div>
    </SiteLayout>
  );
}
