import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { IconArrow, IconDice, IconTrend } from "@/components/icons";
import { getCategory } from "@/data/site";
import { checkTopicAction, suggestTopicAction, type TopicMatch } from "@/lib/interaction-actions";
import { topicCore, topicTitle } from "@/lib/topic";
import { coverUrl } from "@/lib/utils";
import { readVotedSuggestions, saveVotedSuggestions, voterId } from "@/lib/voter";

type Sent = { title: string; votes: number };

/**
 * Sağ sütundaki "Sıra sende" kutusu: okur aklındaki konuyu yazar.
 * Sitede o senaryo varsa yazıya yönlendirir, yoksa öneri olarak yönetim paneline gönderir.
 */
export function SidebarSearch({ onSuggested }: { onSuggested?: () => void } = {}) {
  const [q, setQ] = useState("");
  const [matches, setMatches] = useState<TopicMatch[]>([]);
  const [checking, setChecking] = useState(false);
  const [checkedFor, setCheckedFor] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<Sent | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [website, setWebsite] = useState("");
  const [startedAt] = useState(() => Date.now());

  const core = topicCore(q);
  const title = topicTitle(core);
  const ready = core.length >= 2;

  // Yazdıkça "bu senaryo var mı?" kontrolü
  useEffect(() => {
    if (!ready) {
      setMatches([]);
      setChecking(false);
      setCheckedFor("");
      return;
    }
    setChecking(true);
    let cancelled = false;
    const t = setTimeout(async () => {
      try {
        const res = await checkTopicAction({ data: core });
        if (!cancelled) {
          setMatches(res);
          setCheckedFor(core);
        }
      } catch {
        if (!cancelled) setMatches([]);
      } finally {
        if (!cancelled) setChecking(false);
      }
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [core, ready]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!ready || sending) return;
    setError(null);
    setSending(true);
    try {
      const res = await suggestTopicAction({ data: { topic: q, website, startedAt, voter: voterId() } });
      if (!res.ok) {
        setError(res.message);
      } else if (res.exists.length > 0) {
        setMatches(res.exists);
        setCheckedFor(core);
      } else {
        if (res.id) saveVotedSuggestions(readVotedSuggestions().add(res.id));
        setSent({ title: res.title, votes: res.votes });
        setQ("");
        onSuggested?.();
      }
    } catch {
      setError("Bağlantı sorunu oldu, tekrar dener misin?");
    } finally {
      setSending(false);
    }
  }

  const known = ready && checkedFor === core;
  const exists = known && matches.length > 0;

  return (
    <section>
      <h2 className="font-display text-lg font-semibold">Sıra sende</h2>
      <p className="mb-3 text-xs text-muted">Aklında bir "ya olmasaydı" sorusu mu var? Yaz, biz yazalım.</p>

      {sent ? (
        <div className="anim-fade-in rounded-2xl border border-line bg-paper p-4">
          <p className="text-sm font-semibold">Önerin bize ulaştı, teşekkürler!</p>
          <p className="mt-1 text-sm text-dim">
            <span className="font-medium text-fg">{sent.title}</span>
            {sent.votes > 1
              ? ` senaryosunu senden önce ${sent.votes - 1} kişi daha istemiş. Sıraya aldık.`
              : " listemize eklendi. Yazıldığında sitede göreceksin."}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            <button
              type="button"
              onClick={() => setSent(null)}
              className="text-sm font-semibold text-brand hover:underline"
            >
              Bir konu daha öner
            </button>
            <Link to="/oneriler" className="text-sm font-semibold text-dim hover:text-fg">
              Panoda gör ›
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="relative">
          <div className="flex items-center gap-2 rounded-full border border-line bg-paper py-1.5 pr-1.5 pl-4 transition-colors focus-within:border-fg">
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setError(null);
              }}
              placeholder="Ne olmasaydı? Örn: para"
              autoComplete="off"
              maxLength={100}
              className="min-w-0 flex-1 border-0 bg-transparent py-1.5 text-sm outline-none"
              aria-label="Konu öner"
            />
            {checking || sending ? (
              <span className="size-4 shrink-0 animate-spin rounded-full border-2 border-line border-t-fg" />
            ) : null}
            <button
              type="submit"
              disabled={!ready || sending}
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              aria-label="Gönder"
            >
              <IconArrow className="size-4" />
            </button>
          </div>
          {/* Botlar için görünmez alan */}
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] size-px opacity-0"
          />

          {error ? <p className="mt-2 text-xs text-red-600">{error}</p> : null}

          {exists ? (
            <div className="anim-fade-in mt-3 overflow-hidden rounded-2xl border border-line bg-bg">
              <p className="border-b border-line px-3 py-2 text-xs font-semibold text-brand">
                Bu senaryo zaten var, hemen okuyabilirsin
              </p>
              <ul className="divide-y divide-line">
                {matches.map((p) => {
                  const img = coverUrl(p.image);
                  return (
                    <li key={p.slug}>
                      <Link
                        to="/$slug"
                        params={{ slug: p.slug }}
                        className="group flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-paper"
                      >
                        <div className="size-11 shrink-0 overflow-hidden rounded-lg bg-paper">
                          {img ? <img src={img} alt="" className="size-full object-cover" loading="lazy" /> : null}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[0.7rem] text-muted">{getCategory(p.category)?.name}</p>
                          <p className="line-clamp-2 text-sm font-semibold leading-snug group-hover:text-brand">
                            {p.title}
                          </p>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : known && !checking ? (
            <div className="anim-fade-in mt-3 rounded-2xl border border-dashed border-line px-3 py-2.5">
              <p className="text-xs text-muted">Bu senaryoyu henüz yazmadık</p>
              <p className="mt-0.5 font-display text-sm font-semibold">{title}</p>
              <button
                type="submit"
                disabled={sending}
                className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-bg transition-opacity hover:opacity-85 disabled:opacity-50"
              >
                {sending ? "Gönderiliyor…" : "Bu konuyu öner"}
              </button>
            </div>
          ) : null}
        </form>
      )}

      <div className="mt-3 flex flex-col items-start gap-2">
        <Link
          to="/oneriler"
          className="inline-flex items-center gap-2 text-sm font-medium text-dim transition-colors hover:text-brand"
        >
          <IconTrend className="size-4" />
          En çok istenen senaryolar
        </Link>
        <Link
          to="/rastgele"
          search={{ haric: undefined }}
          className="inline-flex items-center gap-2 text-sm font-medium text-dim transition-colors hover:text-brand"
        >
          <IconDice className="size-4" />
          Karar veremedin mi? Beni şaşırt
        </Link>
      </div>
    </section>
  );
}
