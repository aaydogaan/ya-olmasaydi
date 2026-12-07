import { useMemo, useState } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { Check, ExternalLink, ShieldAlert, Trash2, Undo2 } from "lucide-react";
import { AdminLayout, AdminPageHeader, invalidateAdminOverview, btnSecondary } from "@/components/admin/AdminLayout";
import { adminCheckSessionAction } from "@/lib/admin-actions";
import {
  adminGetCommentsAction,
  adminSetCommentStatusAction,
  type AdminComment,
} from "@/lib/interaction-actions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/yorumlar")({
  loader: async () => {
    const session = await adminCheckSessionAction();
    if (!session.authenticated) throw redirect({ to: "/admin/login" as never });
    return { comments: await adminGetCommentsAction() };
  },
  head: () => ({
    meta: [{ title: "Yorumlar - Ya Olmasaydı Yönetim" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: CommentsPage,
});

type Filter = AdminComment["status"];

const TABS: { key: Filter; label: string }[] = [
  { key: "pending", label: "Onay bekleyen" },
  { key: "approved", label: "Yayında" },
  { key: "spam", label: "Spam" },
];

const adminDate = (d: string) =>
  new Date(d).toLocaleString("tr-TR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

function CommentsPage() {
  const [items, setItems] = useState<AdminComment[]>(Route.useLoaderData().comments);
  const [filter, setFilter] = useState<Filter>("pending");
  const [busy, setBusy] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const counts = useMemo(() => {
    const c = { pending: 0, approved: 0, spam: 0 };
    for (const i of items) c[i.status] += 1;
    return c;
  }, [items]);
  const rows = items.filter((i) => i.status === filter);

  async function act(item: AdminComment, status: Filter | "delete") {
    if (status === "delete" && !window.confirm(`${item.name} adlı kişinin yorumu kalıcı olarak silinsin mi?`)) return;
    setBusy(item.id);
    setError(null);
    try {
      await adminSetCommentStatusAction({ data: { id: item.id, status } });
      invalidateAdminOverview();
      setItems((prev) =>
        status === "delete" ? prev.filter((p) => p.id !== item.id) : prev.map((p) => (p.id === item.id ? { ...p, status } : p)),
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "İşlem yapılamadı.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <AdminLayout activeTab="comments">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-8">
        <AdminPageHeader
          title="Yorumlar"
          description="Okurların gönderdiği yorumlar onaylanınca yazının altında görünür."
        />

        <div className="mt-6 flex w-fit items-center gap-1 rounded-lg bg-stone-200/60 p-0.5" role="tablist">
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

        <div className="mt-4 space-y-3">
          {rows.length === 0 ? (
            <p className="rounded-xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center text-sm text-stone-500">
              Bu bölümde yorum yok.
            </p>
          ) : (
            rows.map((c) => (
              <article key={c.id} className="rounded-xl border border-stone-200 bg-white p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-semibold text-stone-900">{c.name}</p>
                    <p className="text-xs text-stone-500">
                      {c.email || "e-posta yok"} · {adminDate(c.created_at)}
                    </p>
                  </div>
                  <a
                    href={`/${c.post_slug}#yorumlar`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-900"
                  >
                    /{c.post_slug} <ExternalLink className="size-3" />
                  </a>
                </div>
                <p className="mt-3 text-sm leading-relaxed whitespace-pre-line text-stone-700">{c.body}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {c.status !== "approved" ? (
                    <button
                      type="button"
                      disabled={busy === c.id}
                      onClick={() => act(c, "approved")}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
                    >
                      <Check className="size-4" /> Onayla
                    </button>
                  ) : (
                    <button type="button" disabled={busy === c.id} onClick={() => act(c, "pending")} className={btnSecondary}>
                      <Undo2 className="size-4" /> Yayından kaldır
                    </button>
                  )}
                  {c.status !== "spam" ? (
                    <button type="button" disabled={busy === c.id} onClick={() => act(c, "spam")} className={btnSecondary}>
                      <ShieldAlert className="size-4" /> Spam
                    </button>
                  ) : null}
                  <button
                    type="button"
                    disabled={busy === c.id}
                    onClick={() => act(c, "delete")}
                    className={cn(btnSecondary, "text-red-600 hover:bg-red-50")}
                  >
                    <Trash2 className="size-4" /> Sil
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
