import type { ReactNode } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { ExternalLink, FileText, Inbox, LogOut, Mail, MessageSquare, PenLine } from "lucide-react";
import { adminLogoutAction } from "@/lib/admin-actions";
import { cn } from "@/lib/utils";

type Tab = "posts" | "new-post" | "edit" | "comments" | "messages" | "newsletter";

const NAV: { tab: Tab; to: string; label: string; icon: typeof FileText }[] = [
  { tab: "posts", to: "/admin", label: "Yazılar", icon: FileText },
  { tab: "new-post", to: "/admin/yeni-yazi", label: "Yeni yazı", icon: PenLine },
  { tab: "comments", to: "/admin/yorumlar", label: "Yorumlar", icon: MessageSquare },
  { tab: "messages", to: "/admin/mesajlar", label: "Mesajlar", icon: Inbox },
  { tab: "newsletter", to: "/admin/bulten", label: "Bülten", icon: Mail },
];

export function AdminLayout({
  children,
  activeTab = "posts",
}: {
  children: ReactNode;
  activeTab?: Tab;
}) {
  const router = useRouter();

  async function logout() {
    await adminLogoutAction();
    router.navigate({ to: "/admin/login" as never });
  }

  return (
    <div className="min-h-screen bg-[#f6f5f4] font-sans text-stone-900 antialiased" style={{ colorScheme: "light" }}>
      {/* Sol menü (masaüstü) */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-stone-200 bg-white lg:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-stone-100 px-5">
          <img src="/images/logo.png" alt="Ya Olmasaydı" className="h-7 w-auto" />
        </div>
        <nav className="flex-1 space-y-0.5 p-3">
          {NAV.map(({ tab, to, label, icon: Icon }) => {
            const active = activeTab === tab || (tab === "posts" && activeTab === "edit");
            return (
              <Link
                key={tab}
                to={to as never}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-stone-100 font-semibold text-stone-900"
                    : "text-stone-500 hover:bg-stone-50 hover:text-stone-900",
                )}
              >
                <Icon className={cn("size-4", active ? "text-brand" : "")} />
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="space-y-0.5 border-t border-stone-100 p-3">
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
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-stone-200 bg-white/95 px-4 backdrop-blur lg:hidden">
        <img src="/images/logo.png" alt="Ya Olmasaydı" className="h-6 w-auto" />
        <nav className="-mr-2 flex items-center gap-1 overflow-x-auto pl-3">
          {NAV.map(({ tab, to, label }) => (
            <Link
              key={tab}
              to={to as never}
              className={cn(
                "shrink-0 rounded-md px-2.5 py-1.5 text-sm",
                activeTab === tab ? "bg-stone-100 font-semibold" : "text-stone-500",
              )}
            >
              {label}
            </Link>
          ))}
          <button
            type="button"
            onClick={logout}
            aria-label="Çıkış yap"
            className="rounded-md p-2 text-stone-500 hover:bg-stone-100"
          >
            <LogOut className="size-4" />
          </button>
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
