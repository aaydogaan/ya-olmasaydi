import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { ExternalLink, FileText, Inbox, Lightbulb, LogOut, Mail, MessageSquare, PenLine } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { adminLogoutAction } from "@/lib/admin-actions";
import { adminGetOverviewAction, type AdminOverview } from "@/lib/interaction-actions";
import { cn } from "@/lib/utils";

type Tab = "posts" | "new-post" | "edit" | "comments" | "suggestions" | "messages" | "newsletter";

const NAV: { tab: Tab; to: string; label: string; icon: typeof FileText; badge?: keyof AdminOverview }[] = [
  { tab: "posts", to: "/admin", label: "Yazılar", icon: FileText },
  { tab: "new-post", to: "/admin/yeni-yazi", label: "Yeni yazı", icon: PenLine },
  { tab: "comments", to: "/admin/yorumlar", label: "Yorumlar", icon: MessageSquare, badge: "pendingComments" },
  { tab: "suggestions", to: "/admin/oneriler", label: "Öneriler", icon: Lightbulb, badge: "newSuggestions" },
  { tab: "messages", to: "/admin/mesajlar", label: "Mesajlar", icon: Inbox, badge: "unreadMessages" },
  { tab: "newsletter", to: "/admin/bulten", label: "Bülten", icon: Mail },
];

/** Menü rozetleri için özet; sayfalar arasında gezerken tekrar tekrar istenmesin diye kısa süre saklanır */
let overviewCache: { at: number; data: AdminOverview } | null = null;

export function useAdminOverview() {
  const [data, setData] = useState<AdminOverview | null>(overviewCache?.data ?? null);
  useEffect(() => {
    if (overviewCache && Date.now() - overviewCache.at < 30_000) return;
    let alive = true;
    adminGetOverviewAction()
      .then((d) => {
        overviewCache = { at: Date.now(), data: d };
        if (alive) setData(d);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return data;
}

/** Bir işlemden sonra (yorum onayı, mesaj okundu) rozetlerin yenilenmesi için */
export function invalidateAdminOverview() {
  overviewCache = null;
}

function Badge({ n }: { n: number | undefined }) {
  if (!n) return null;
  return (
    <span className="ml-auto min-w-5 rounded-full bg-brand px-1.5 py-px text-center text-[0.7rem] font-semibold text-white">
      {n > 99 ? "99+" : n}
    </span>
  );
}

export function AdminLayout({
  children,
  activeTab = "posts",
}: {
  children: ReactNode;
  activeTab?: Tab;
}) {
  const router = useRouter();
  const overview = useAdminOverview();

  async function logout() {
    await adminLogoutAction();
    router.navigate({ to: "/admin/login" as never });
  }

  return (
    <div className="admin-root admin-page min-h-screen bg-[#f6f5f4] font-sans text-stone-900 antialiased">
      {/* Sol menü (masaüstü) */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-stone-200 bg-white lg:flex">
        <div className="flex h-16 items-center justify-between gap-2.5 border-b border-stone-100 px-5">
          <Link to={"/admin" as never}>
            <img src="/images/logo.png" alt="Ya Olmasaydı" className="h-7 w-auto" />
          </Link>
          <span className="rounded-md bg-stone-100 px-1.5 py-0.5 text-[0.65rem] font-semibold tracking-wide text-stone-500 uppercase">
            Panel
          </span>
        </div>
        <nav className="flex-1 space-y-0.5 p-3">
          {NAV.map(({ tab, to, label, icon: Icon, badge }) => {
            const active = activeTab === tab || (tab === "posts" && activeTab === "edit");
            return (
              <Link
                key={tab}
                to={to as never}
                className={cn(
                  "relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-stone-100 font-semibold text-stone-900"
                    : "text-stone-500 hover:bg-stone-50 hover:text-stone-900",
                )}
              >
                {active ? <span className="absolute inset-y-1.5 left-0 w-[3px] rounded-full bg-brand" /> : null}
                <Icon className={cn("size-4", active ? "text-brand" : "")} />
                {label}
                {badge ? <Badge n={overview?.[badge] as number | undefined} /> : null}
              </Link>
            );
          })}
        </nav>
        <div className="space-y-0.5 border-t border-stone-100 p-3">
          <div className="flex items-center justify-between rounded-lg px-3 py-1.5 text-sm text-stone-500">
            <span>Görünüm</span>
            <ThemeToggle className="flex size-8 items-center justify-center rounded-lg text-base text-stone-600 hover:bg-stone-100 hover:text-stone-900" />
          </div>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-stone-500 hover:bg-stone-50 hover:text-stone-900"
          >
            <ExternalLink className="size-4" />
            Siteyi aç
          </a>
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-stone-500 hover:bg-stone-50 hover:text-stone-900"
          >
            <LogOut className="size-4" />
            Çıkış yap
          </button>
        </div>
      </aside>

      {/* Üst çubuk (mobil/tablet) */}
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur lg:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <Link to={"/admin" as never}>
            <img src="/images/logo.png" alt="Ya Olmasaydı" className="h-6 w-auto" />
          </Link>
          <div className="flex items-center gap-1">
            <ThemeToggle className="flex size-9 items-center justify-center rounded-lg text-base text-stone-600 hover:bg-stone-100" />
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Siteyi aç"
              className="flex size-9 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100"
            >
              <ExternalLink className="size-4" />
            </a>
            <button
              type="button"
              onClick={logout}
              aria-label="Çıkış yap"
              className="flex size-9 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        </div>
        <nav className="flex items-center gap-1 overflow-x-auto px-3 pb-2">
          {NAV.map(({ tab, to, label, badge }) => {
            const active = activeTab === tab || (tab === "posts" && activeTab === "edit");
            const n = badge ? (overview?.[badge] as number | undefined) : undefined;
            return (
              <Link
                key={tab}
                to={to as never}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm",
                  active ? "bg-stone-900 font-semibold text-white" : "text-stone-500 hover:bg-stone-100",
                )}
              >
                {label}
                {n ? (
                  <span className="rounded-full bg-brand px-1.5 text-[0.65rem] font-semibold text-white">{n}</span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="lg:pl-60">{children}</main>
    </div>
  );
}

/** Admin sayfalarında ortak başlık satırı */
export function AdminPageHeader({
  title,
  description,
  actions,
  back,
}: {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  back?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {back}
        <h1 className="font-display text-2xl font-semibold tracking-tight">{title}</h1>
        {description ? <p className="mt-1 text-sm text-stone-500">{description}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export const adminInput =
  "w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 outline-none transition focus:border-stone-400 focus:ring-4 focus:ring-stone-100";

export const adminLabel = "mb-1.5 block text-[0.8rem] font-medium text-stone-700";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-stone-800 disabled:opacity-50";

export const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-50 disabled:opacity-50";

export function StatusBadge({ published }: { published: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium",
        published ? "bg-emerald-50 text-emerald-700" : "bg-stone-100 text-stone-600",
      )}
    >
      <span className={cn("size-1.5 rounded-full", published ? "bg-emerald-500" : "bg-stone-400")} />
      {published ? "Yayında" : "Taslak"}
    </span>
  );
}
