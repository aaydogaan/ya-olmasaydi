import { useMemo, useState } from "react";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { BarChart3, ExternalLink, FileText, Inbox, Lightbulb, Loader2, Mail, MessageSquare, Pencil, Plus, Search, Trash2 } from "lucide-react";
import {
  AdminLayout,
  AdminPageHeader,
  StatusBadge,
  useAdminOverview,
  adminInput,
  btnPrimary,
  btnSecondary,
} from "@/components/admin/AdminLayout";
import { CATEGORIES } from "@/data/site";
import {
  adminCheckSessionAction,
  adminDeletePostAction,
  adminGetPostsAction,
} from "@/lib/admin-actions";
import { cn, coverUrl } from "@/lib/utils";

export const Route = createFileRoute("/admin/")({
  loader: async () => {
    const session = await adminCheckSessionAction();
    if (!session.authenticated) throw redirect({ to: "/admin/login" as never });
    const res = await adminGetPostsAction({ data: { limit: 1000 } });
    const posts = (res.items as AdminRow[])
      .slice()
      .sort((a, b) => String(b.published_at ?? "").localeCompare(String(a.published_at ?? "")));
    return { posts };
  },
  head: () => ({
    meta: [
      { title: "Yazılar - Ya Olmasaydı Yönetim" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: PostsPage,
});

type AdminRow = {
  id: string;
  title: string;
  slug: string;
  cover_image: string | null;
  category_slug: string | null;
  category_name: string | null;
  author_name: string | null;
  published_at: string | null;
  updated_at: string | null;
  is_published: boolean;
};

type StatusFilter = "all" | "published" | "draft";
const PAGE_SIZE = 20;

const dateFmt = (d: string | null) =>
  d ? new Date(d).toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric" }) : "—";

function PostsPage() {
  const loaded = Route.useLoaderData();
  const [posts, setPosts] = useState<AdminRow[]>(loaded.posts);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState<AdminRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const overview = useAdminOverview();

  const counts = useMemo(() => {
    const published = posts.filter((p) => p.is_published).length;
    return { all: posts.length, published, draft: posts.length - published };
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.toLocaleLowerCase("tr").trim();
    return posts.filter((p) => {
      if (status === "published" && !p.is_published) return false;
      if (status === "draft" && p.is_published) return false;
      if (category !== "all" && p.category_slug !== category) return false;
      if (!q) return true;
      return p.title.toLocaleLowerCase("tr").includes(q) || p.slug.includes(q);
    });
  }, [posts, query, status, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  async function confirmDelete() {
    if (!toDelete) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      await adminDeletePostAction({ data: toDelete.id });
      setPosts((prev) => prev.filter((p) => p.id !== toDelete.id));
      setToDelete(null);
    } catch (e) {
      setDeleteError(e instanceof Error ? e.message : "Silinemedi.");
    } finally {
      setDeleting(false);
    }
  }

  const tabs: { key: StatusFilter; label: string }[] = [
    { key: "all", label: "Tümü" },
    { key: "published", label: "Yayında" },
    { key: "draft", label: "Taslak" },
  ];

  return (
    <AdminLayout activeTab="posts">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
        <AdminPageHeader
          title="Yazılar"
          description={`${counts.published} yayında · ${counts.draft} taslak`}
          actions={
            <Link to={"/admin/yeni-yazi" as never} className={btnPrimary}>
              <Plus className="size-4" />
              Yeni yazı
            </Link>
          }
        />

        {/* Özet */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
          <StatCard icon={FileText} label="Yayındaki yazı" value={counts.published} hint={`${counts.draft} taslak`} />
          <StatCard
            icon={MessageSquare}
            label="Onay bekleyen yorum"
            value={overview?.pendingComments}
            to="/admin/yorumlar"
            alert={!!overview?.pendingComments}
          />
          <StatCard
            icon={Lightbulb}
            label="Yeni konu önerisi"
            value={overview?.newSuggestions}
            to="/admin/oneriler"
            alert={!!overview?.newSuggestions}
          />
          <StatCard
            icon={Inbox}
            label="Okunmamış mesaj"
            value={overview?.unreadMessages}
            to="/admin/mesajlar"
            alert={!!overview?.unreadMessages}
          />
          <StatCard
            icon={Mail}
            label="Bülten abonesi"
            value={overview?.activeSubscribers}
            hint={overview ? `bu hafta +${overview.newSubscribers7d}` : undefined}
            to="/admin/bulten"
          />
          <StatCard
            icon={BarChart3}
            label="Anket oyu"
            value={overview?.pollVotes}
            hint={overview ? `bu hafta +${overview.pollVotes7d}` : undefined}
          />
        </div>

        {overview && overview.topPolls.length > 0 ? (
          <div className="mt-3 rounded-xl border border-stone-200 bg-white p-4">
            <p className="text-xs font-medium text-stone-500">En çok oy alan anketler</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {overview.topPolls.map((t) => {
                const post = posts.find((p) => p.slug === t.slug);
                return (
                  <li key={t.slug}>
                    <a
                      href={`/${t.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-stone-200 px-3 py-1 text-sm text-stone-700 hover:border-stone-400"
                    >
                      <span className="max-w-[16rem] truncate">{post?.title ?? t.slug}</span>
                      <span className="text-xs font-semibold text-brand">{t.votes}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}

        <div className="mt-6 overflow-hidden rounded-xl border border-stone-200 bg-white">
          {/* Filtreler */}
          <div className="flex flex-col gap-3 border-b border-stone-100 p-3 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-1 rounded-lg bg-stone-100 p-0.5" role="tablist">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={status === t.key}
                  onClick={() => {
                    setStatus(t.key);
                    setPage(1);
                  }}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-sm transition",
                    status === t.key ? "bg-white font-medium shadow-sm" : "text-stone-500 hover:text-stone-900",
                  )}
                >
                  {t.label}
                  <span className="ml-1.5 text-xs text-stone-400">{counts[t.key]}</span>
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setPage(1);
                }}
                aria-label="Kategoriye göre filtrele"
                className={cn(adminInput, "sm:w-48")}
              >
                <option value="all">Tüm kategoriler</option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
              <div className="relative sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400" />
                <input
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Başlık veya adres ara"
                  aria-label="Yazı ara"
                  className={cn(adminInput, "pl-9")}
                />
              </div>
            </div>
          </div>

          {/* Liste */}
          {rows.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <p className="font-medium">Yazı bulunamadı</p>
              <p className="mt-1 text-sm text-stone-500">Filtreleri değiştirmeyi deneyin.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="hidden border-b border-stone-100 text-left text-xs text-stone-500 md:table-header-group">
                <tr>
                  <th className="px-4 py-2.5 font-medium">Yazı</th>
                  <th className="px-3 py-2.5 font-medium">Kategori</th>
                  <th className="hidden px-3 py-2.5 font-medium xl:table-cell">Yazar</th>
                  <th className="px-3 py-2.5 font-medium">Tarih</th>
                  <th className="px-3 py-2.5 font-medium">Durum</th>
                  <th className="px-4 py-2.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {rows.map((p) => {
                  const img = coverUrl(p.cover_image);
                  return (
                    <tr key={p.id} className="group hover:bg-stone-50/60">
                      <td className="px-4 py-3">
                        <Link to={`/admin/duzenle/${p.id}` as never} className="flex items-center gap-3">
                          <div className="size-11 shrink-0 overflow-hidden rounded-md bg-stone-100">
                            {img ? <img src={img} alt="" loading="lazy" className="size-full object-cover" /> : null}
                          </div>
                          <div className="min-w-0">
                            <p className="line-clamp-1 font-medium text-stone-900 group-hover:underline">{p.title}</p>
                            <p className="truncate text-xs text-stone-400">/{p.slug}</p>
                            <div className="mt-1 flex items-center gap-2 md:hidden">
                              <StatusBadge published={p.is_published} />
                              <span className="text-xs text-stone-400">{dateFmt(p.published_at)}</span>
                            </div>
                          </div>
                        </Link>
                      </td>
                      <td className="hidden px-3 py-3 whitespace-nowrap text-stone-600 md:table-cell">{p.category_name || "—"}</td>
                      <td className="hidden px-3 py-3 whitespace-nowrap text-stone-600 xl:table-cell">{p.author_name || "—"}</td>
                      <td className="hidden px-3 py-3 whitespace-nowrap text-stone-500 md:table-cell">
                        {dateFmt(p.published_at)}
                      </td>
                      <td className="hidden px-3 py-3 md:table-cell">
                        <StatusBadge published={p.is_published} />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-0.5">
                          {p.is_published ? (
                            <a
                              href={`/${p.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Sitede gör"
                              aria-label="Sitede gör"
                              className="rounded-md p-2 text-stone-400 hover:bg-stone-100 hover:text-stone-900"
                            >
                              <ExternalLink className="size-4" />
                            </a>
                          ) : null}
                          <Link
                            to={`/admin/duzenle/${p.id}` as never}
                            title="Düzenle"
                            aria-label="Düzenle"
                            className="rounded-md p-2 text-stone-400 hover:bg-stone-100 hover:text-stone-900"
                          >
                            <Pencil className="size-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => setToDelete(p)}
                            title="Sil"
                            aria-label="Sil"
                            className="rounded-md p-2 text-stone-400 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>
          )}

          {totalPages > 1 ? (
            <div className="flex items-center justify-between border-t border-stone-100 px-4 py-3 text-sm text-stone-500">
              <span>
                {(current - 1) * PAGE_SIZE + 1}–{Math.min(current * PAGE_SIZE, filtered.length)} / {filtered.length}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPage(current - 1)}
                  disabled={current === 1}
                  className={cn(btnSecondary, "px-3 py-1.5")}
                >
                  Önceki
                </button>
                <button
                  type="button"
                  onClick={() => setPage(current + 1)}
                  disabled={current === totalPages}
                  className={cn(btnSecondary, "px-3 py-1.5")}
                >
                  Sonraki
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Silme onayı */}
      {toDelete ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-title"
          onMouseDown={(e) => e.target === e.currentTarget && !deleting && setToDelete(null)}
        >
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h2 id="delete-title" className="font-display text-lg font-semibold">
              Yazı silinsin mi?
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              <strong className="text-stone-900">{toDelete.title}</strong> kalıcı olarak silinecek. Bu işlem geri
              alınamaz ve yazının adresi 404 verir.
            </p>
            {deleteError ? <p className="mt-3 text-sm text-red-600">{deleteError}</p> : null}
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" onClick={() => setToDelete(null)} disabled={deleting} className={btnSecondary}>
                Vazgeç
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deleting ? <Loader2 className="size-4 animate-spin" /> : null}
                Sil
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </AdminLayout>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  to,
  alert,
  className,
}: {
  className?: string;
  icon: typeof FileText;
  label: string;
  value: number | undefined;
  hint?: string;
  to?: string;
  alert?: boolean;
}) {
  const body = (
    <>
      <div className="flex items-center justify-between">
        <span className={cn("flex size-8 items-center justify-center rounded-lg", alert ? "bg-brand/10 text-brand" : "bg-stone-100 text-stone-500")}>
          <Icon className="size-4" />
        </span>
        {alert ? <span className="size-2 rounded-full bg-brand" /> : null}
      </div>
      <p className="mt-3 font-display text-2xl font-semibold tabular-nums">
        {value === undefined ? <span className="inline-block h-7 w-10 animate-pulse rounded bg-stone-100" /> : value.toLocaleString("tr-TR")}
      </p>
      <p className="mt-0.5 text-xs text-stone-500">{label}</p>
      {hint ? <p className="mt-1 text-[0.7rem] text-stone-400">{hint}</p> : null}
    </>
  );
  const cls = cn("block rounded-xl border border-stone-200 bg-white p-4 transition", className);
  return to ? (
    <Link to={to as never} className={cn(cls, "hover:border-stone-400")}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}
