import { useState } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { Copy, Download, Trash2 } from "lucide-react";
import { AdminLayout, AdminPageHeader, invalidateAdminOverview, btnPrimary, btnSecondary } from "@/components/admin/AdminLayout";
import { adminCheckSessionAction } from "@/lib/admin-actions";
import {
  adminDeleteSubscriberAction,
  adminGetSubscribersAction,
  type AdminSubscriber,
} from "@/lib/interaction-actions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/bulten")({
  loader: async () => {
    const session = await adminCheckSessionAction();
    if (!session.authenticated) throw redirect({ to: "/admin/login" as never });
    return { items: await adminGetSubscribersAction() };
  },
  head: () => ({
    meta: [{ title: "Bülten - Ya Olmasaydı Yönetim" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: NewsletterPage,
});

const SITE_URL = "https://yaolmasaydi.com";
const unsubscribeUrl = (token: string) => `${SITE_URL}/bulten/ayril?t=${token}`;
const dateFmt = (d: string) => new Date(d).toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric" });

function NewsletterPage() {
  const [items, setItems] = useState<AdminSubscriber[]>(Route.useLoaderData().items);
  const [note, setNote] = useState<string | null>(null);
  const active = items.filter((i) => i.status === "active");

  async function copyEmails() {
    await navigator.clipboard.writeText(active.map((i) => i.email).join(", "));
    setNote(`${active.length} adres panoya kopyalandı.`);
  }

  function downloadCsv() {
    const lines = [
      "email,abone_olma_tarihi,ayrilma_baglantisi",
      ...active.map((i) => `${i.email},${i.created_at.slice(0, 10)},${unsubscribeUrl(i.token)}`),
    ];
    const blob = new Blob([`﻿${lines.join("\n")}`], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `ya-olmasaydi-bulten-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function remove(item: AdminSubscriber) {
    if (!window.confirm(`${item.email} listeden kalıcı olarak silinsin mi?`)) return;
    await adminDeleteSubscriberAction({ data: item.id });
    invalidateAdminOverview();
    setItems((prev) => prev.filter((p) => p.id !== item.id));
  }

  return (
    <AdminLayout activeTab="newsletter">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-8">
        <AdminPageHeader
          title="Bülten"
          description={`${active.length} aktif abone · ${items.length - active.length} ayrılan`}
          actions={
            <>
              <button type="button" onClick={copyEmails} disabled={!active.length} className={btnSecondary}>
                <Copy className="size-4" /> Adresleri kopyala
              </button>
              <button type="button" onClick={downloadCsv} disabled={!active.length} className={btnPrimary}>
                <Download className="size-4" /> CSV indir
              </button>
            </>
          }
        />

        <p className="mt-4 rounded-xl border border-stone-200 bg-white p-4 text-sm leading-relaxed text-stone-600">
          Yeni yazı duyurusunu bir e-posta servisinden (Brevo, MailerLite gibi) gönderebilirsin. CSV dosyasında her
          abonenin kendi "bültenden ayrıl" bağlantısı da var, e-postanın altına bu bağlantıyı koyman gerekiyor. Ayrılan
          kişiler listeye otomatik olarak dahil edilmez.
        </p>
        {note ? <p className="mt-3 text-sm text-emerald-700">{note}</p> : null}

        <div className="mt-4 overflow-hidden rounded-xl border border-stone-200 bg-white">
          {items.length === 0 ? (
            <p className="px-6 py-12 text-center text-sm text-stone-500">Henüz abone yok.</p>
          ) : (
            <table className="w-full text-sm">
              <thead className="border-b border-stone-100 bg-stone-50 text-left text-xs text-stone-500">
                <tr>
                  <th className="px-5 py-2.5 font-medium">E-posta</th>
                  <th className="hidden px-5 py-2.5 font-medium sm:table-cell">Tarih</th>
                  <th className="px-5 py-2.5 font-medium">Durum</th>
                  <th className="px-5 py-2.5" />
                </tr>
              </thead>
              <tbody>
                {items.map((s) => (
                  <tr key={s.id} className="border-b border-stone-100 last:border-0">
                    <td className="px-5 py-3 break-all text-stone-900">{s.email}</td>
                    <td className="hidden px-5 py-3 text-stone-500 sm:table-cell">{dateFmt(s.created_at)}</td>
                    <td className="px-5 py-3">
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-xs font-medium",
                          s.status === "active" ? "bg-emerald-50 text-emerald-700" : "bg-stone-100 text-stone-500",
                        )}
                      >
                        {s.status === "active" ? "Aktif" : "Ayrıldı"}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => remove(s)}
                        aria-label={`${s.email} sil`}
                        className="rounded-md p-1.5 text-stone-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
