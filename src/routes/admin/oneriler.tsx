import { useMemo, useState } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { Check, CheckCheck, Copy, Lightbulb, Trash2, Undo2, X } from "lucide-react";
import { AdminLayout, AdminPageHeader, invalidateAdminOverview, btnSecondary } from "@/components/admin/AdminLayout";
import { adminCheckSessionAction } from "@/lib/admin-actions";
import {
  adminGetSuggestionsAction,
  adminUpdateSuggestionAction,
  type AdminSuggestion,
  type SuggestionStatus,
} from "@/lib/interaction-actions";
import { topicTitle } from "@/lib/topic";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/oneriler")({
  loader: async () => {
    const session = await adminCheckSessionAction();
    if (!session.authenticated) throw redirect({ to: "/admin/login" as never });
    return { items: await adminGetSuggestionsAction() };
  },
  head: () => ({
    meta: [{ title: "Konu önerileri - Ya Olmasaydı Yönetim" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: SuggestionsPage,
});

const TABS: { key: SuggestionStatus; label: string }[] = [
  { key: "new", label: "Yeni" },
  { key: "planned", label: "Yazılacak" },
  { key: "done", label: "Yazıldı" },
  { key: "rejected", label: "Elenen" },
];

const shortDate = (d: string) =>
  new Date(d).toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Istanbul" });

function SuggestionsPage() {
  const [items, setItems] = useState<AdminSuggestion[]>(Route.useLoaderData().items);
  const [filter, setFilter] = useState<SuggestionStatus>("new");
  const [busy, setBusy] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<number | null>(null);

  const counts = useMemo(() => {
    const c: Record<SuggestionStatus, number> = { new: 0, planned: 0, done: 0, rejected: 0 };
    for (const i of items) c[i.status] += 1;
    return c;
  }, [items]);
  const rows = items.filter((i) => i.status === filter);

  async function act(item: AdminSuggestion, action: SuggestionStatus | "delete") {
    if (action === "delete" && !window.confirm(`"${item.topic}" önerisi kalıcı olarak silinsin mi?`)) return;
    setBusy(item.id);
    setError(null);
    try {
      await adminUpdateSuggestionAction({ data: { id: item.id, action } });
      invalidateAdminOverview();
      setItems((prev) =>
        action === "delete"
          ? prev.filter((p) => p.id !== item.id)
          : prev.map((p) => (p.id === item.id ? { ...p, status: action } : p)),
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "İşlem yapılamadı.");
    } finally {
      setBusy(null);
    }
  }

  async function copy(item: AdminSuggestion) {
    try {
      await navigator.clipboard.writeText(topicTitle(item.topic));
      setCopied(item.id);
      setTimeout(() => setCopied((c) => (c === item.id ? null : c)), 1500);
    } catch {
      /* pano izni yoksa sessiz geç */
    }
  }

  return (
    <AdminLayout activeTab="suggestions">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-8">
        <AdminPageHeader
          title="Konu önerileri"
          description={`Okurların "Sıra sende" kutusundan gönderdiği konular. Aynı konu tekrar gelince oyu artar.`}
        />

        <div className="mt-6 flex w-fit flex-wrap items-center gap-1 rounded-lg bg-stone-200/60 p-0.5" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={filter === t.key}
              onClick={() => setFilter(t.key)}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm transition",
                filter === t.key ? "bg-white font-medium shadow-sm" : "text-stone-500 hover:text-stone-900",
              )}
            >
              {t.label}
              <span className="ml-1.5 text-xs text-stone-400">{counts[t.key]}</span>
            </button>
          ))}
        </div>

        {error ? <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

        <div className="mt-4 overflow-hidden rounded-xl border border-stone-200 bg-white">
          {rows.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <Lightbulb className="mx-auto size-6 text-stone-300" />
              <p className="mt-2 text-sm text-stone-500">Bu bölümde öneri yok.</p>
            </div>
          ) : (
            <ul className="divide-y divide-stone-100">
              {rows.map((s) => (
                <li key={s.id} className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div
                      className={cn(
                        "flex size-11 shrink-0 flex-col items-center justify-center rounded-lg",
                        s.votes > 1 ? "bg-brand/10 text-brand" : "bg-stone-100 text-stone-500",
                      )}
                      title={`${s.votes} kişi önerdi`}
                    >
                      <span className="text-base leading-none font-semibold tabular-nums">{s.votes}</span>
                      <span className="mt-0.5 text-[0.6rem] leading-none">kişi</span>
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-stone-900">{topicTitle(s.topic)}</p>
                      <p className="text-xs text-stone-400">
                        İlk öneri {shortDate(s.created_at)}
                        {s.votes > 1 ? ` · son ${shortDate(s.last_at)}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => copy(s)}
                      title="Başlığı kopyala"
                      className="rounded-md p-2 text-stone-400 hover:bg-stone-100 hover:text-stone-900"
                    >
                      {copied === s.id ? <Check className="size-4 text-emerald-600" /> : <Copy className="size-4" />}
                    </button>
                    {s.status === "new" ? (
                      <>
                        <button type="button" disabled={busy === s.id} onClick={() => act(s, "planned")} className={cn(btnSecondary, "px-3 py-1.5")}>
                          <Check className="size-4" /> Yazılacak
                        </button>
                        <button type="button" disabled={busy === s.id} onClick={() => act(s, "rejected")} className={cn(btnSecondary, "px-3 py-1.5")}>
                          <X className="size-4" /> Ele
                        </button>
                      </>
                    ) : null}
                    {s.status === "planned" ? (
                      <button type="button" disabled={busy === s.id} onClick={() => act(s, "done")} className={cn(btnSecondary, "px-3 py-1.5")}>
                        <CheckCheck className="size-4" /> Yazıldı
                      </button>
                    ) : null}
                    {s.status !== "new" ? (
                      <button type="button" disabled={busy === s.id} onClick={() => act(s, "new")} className={cn(btnSecondary, "px-3 py-1.5")}>
                        <Undo2 className="size-4" /> Geri al
                      </button>
                    ) : null}
                    <button
                      type="button"
                      disabled={busy === s.id}
                      onClick={() => act(s, "delete")}
                      title="Sil"
                      className="rounded-md p-2 text-stone-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
