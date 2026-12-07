import { useState } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { Mail, MailOpen, Reply, Trash2 } from "lucide-react";
import { AdminLayout, AdminPageHeader, invalidateAdminOverview, btnSecondary } from "@/components/admin/AdminLayout";
import { adminCheckSessionAction } from "@/lib/admin-actions";
import {
  adminGetSubmissionsAction,
  adminUpdateSubmissionAction,
  type AdminSubmission,
  type FormKind,
} from "@/lib/interaction-actions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/mesajlar")({
  loader: async () => {
    const session = await adminCheckSessionAction();
    if (!session.authenticated) throw redirect({ to: "/admin/login" as never });
    return { items: await adminGetSubmissionsAction() };
  },
  head: () => ({
    meta: [{ title: "Mesajlar - Ya Olmasaydı Yönetim" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: MessagesPage,
});

const KIND: Record<FormKind, { label: string; className: string }> = {
  iletisim: { label: "İletişim", className: "bg-sky-50 text-sky-700" },
  yazar: { label: "Yazar başvurusu", className: "bg-violet-50 text-violet-700" },
  hikaye: { label: "Okur hikâyesi", className: "bg-amber-50 text-amber-700" },
};

type Filter = "all" | FormKind;

const dateFmt = (d: string) =>
  new Date(d).toLocaleString("tr-TR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

function MessagesPage() {
  const [items, setItems] = useState<AdminSubmission[]>(Route.useLoaderData().items);
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const rows = items.filter((i) => filter === "all" || i.kind === filter);
  const unread = items.filter((i) => !i.is_read).length;

  async function update(item: AdminSubmission, action: "read" | "unread" | "delete") {
    if (action === "delete" && !window.confirm(`${item.name} adlı kişinin gönderisi kalıcı olarak silinsin mi?`)) return;
    setError(null);
    try {
      await adminUpdateSubmissionAction({ data: { id: item.id, action } });
      invalidateAdminOverview();
      setItems((prev) =>
        action === "delete"
          ? prev.filter((p) => p.id !== item.id)
          : prev.map((p) => (p.id === item.id ? { ...p, is_read: action === "read" } : p)),
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "İşlem yapılamadı.");
    }
  }

  function toggle(item: AdminSubmission) {
    setOpen((cur) => (cur === item.id ? null : item.id));
    if (!item.is_read) void update(item, "read");
  }

  const tabs: { key: Filter; label: string }[] = [
    { key: "all", label: "Tümü" },
    { key: "iletisim", label: "İletişim" },
    { key: "yazar", label: "Yazar" },
    { key: "hikaye", label: "Hikâye" },
  ];

  return (
    <AdminLayout activeTab="messages">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-8">
        <AdminPageHeader
          title="Mesajlar"
          description={`İletişim, yazar başvurusu ve hikâye formlarından gelenler · ${unread} okunmamış`}
        />

        <div className="mt-6 flex w-fit flex-wrap items-center gap-1 rounded-lg bg-stone-200/60 p-0.5" role="tablist">
          {tabs.map((t) => (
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
            </button>
          ))}
        </div>

        {error ? <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

        <div className="mt-4 overflow-hidden rounded-xl border border-stone-200 bg-white">
          {rows.length === 0 ? (
            <p className="px-6 py-12 text-center text-sm text-stone-500">Henüz gelen bir şey yok.</p>
          ) : (
            rows.map((m) => (
              <div key={m.id} className="border-b border-stone-100 last:border-0">
                <button
                  type="button"
                  onClick={() => toggle(m)}
                  aria-expanded={open === m.id}
                  className="flex w-full items-start gap-3 px-5 py-4 text-left hover:bg-stone-50"
                >
                  <span
                    className={cn("mt-2 size-2 shrink-0 rounded-full", m.is_read ? "bg-transparent" : "bg-brand")}
                    aria-label={m.is_read ? undefined : "Okunmamış"}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className={cn("text-sm text-stone-900", !m.is_read && "font-semibold")}>{m.name}</span>
                      <span className={cn("rounded-full px-2 py-0.5 text-[0.7rem] font-medium", KIND[m.kind].className)}>
                        {KIND[m.kind].label}
                      </span>
                    </span>
                    <span className="mt-0.5 block truncate text-sm text-stone-500">
                      {m.subject ? `${m.subject} · ` : ""}
                      {m.body.slice(0, 140)}
                    </span>
                  </span>
                  <span className="shrink-0 text-xs text-stone-400">{dateFmt(m.created_at)}</span>
                </button>
                {open === m.id ? (
                  <div className="space-y-4 bg-stone-50/60 px-5 pt-1 pb-5 sm:pl-10">
                    <dl className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-[auto_1fr]">
                      <dt className="text-stone-500">E-posta</dt>
                      <dd className="text-stone-900">{m.email}</dd>
                      {m.subject ? (
                        <>
                          <dt className="text-stone-500">{m.kind === "yazar" ? "Konu önerisi" : "Konu"}</dt>
                          <dd className="text-stone-900">{m.subject}</dd>
                        </>
                      ) : null}
                      {Object.entries(m.extra).map(([k, v]) => (
                        <div key={k} className="contents">
                          <dt className="text-stone-500">{k}</dt>
                          <dd className="text-stone-900">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="rounded-lg border border-stone-200 bg-white p-4 text-sm leading-relaxed whitespace-pre-line text-stone-800">
                      {m.body}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject || "Ya Olmasaydı"}`)}`}
                        className={btnSecondary}
                      >
                        <Reply className="size-4" /> E-postayla yanıtla
                      </a>
                      <button type="button" onClick={() => update(m, m.is_read ? "unread" : "read")} className={btnSecondary}>
                        {m.is_read ? <Mail className="size-4" /> : <MailOpen className="size-4" />}
                        {m.is_read ? "Okunmadı yap" : "Okundu yap"}
                      </button>
                      <button
                        type="button"
                        onClick={() => update(m, "delete")}
                        className={cn(btnSecondary, "text-red-600 hover:bg-red-50")}
                      >
                        <Trash2 className="size-4" /> Sil
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
