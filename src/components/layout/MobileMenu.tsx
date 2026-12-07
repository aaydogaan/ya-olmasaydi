import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { IconArrow, IconClose, IconDice, IconSearch, IconUser } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialLinks";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CATEGORIES } from "@/data/site";

const PAGES = [
  { to: "/oneriler" as const, label: "En çok istenen senaryolar" },
  { to: "/hakkimizda" as const, label: "Hakkımızda" },
  { to: "/ya-podcast" as const, label: "Podcast" },
  { to: "/iletisim" as const, label: "İletişim" },
];

const LEGAL = [
  { to: "/sartlar-ve-kosullar" as const, label: "Şartlar ve Koşullar" },
  { to: "/gizlilik-politikasi" as const, label: "Gizlilik Politikası" },
];

/** Soldan açılan menü (mobilde ana menü, masaüstünde hamburger menü) */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const panelRef = useRef<HTMLElement>(null);

  // Açıkken arka planı kilitle, ESC ile kapat, odağı panele taşı
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    panelRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  function search(e: FormEvent) {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    setQ("");
    onClose();
    navigate({ to: "/ara", search: { q: query } });
  }

  const linkCls = "block rounded-lg px-3 py-2 text-[0.95rem] text-fg transition-colors hover:bg-paper";
  const activeCls = { className: "bg-paper font-semibold" };

  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Menü">
      <button
        type="button"
        className="anim-fade-in absolute inset-0 bg-black/45 backdrop-blur-[2px]"
        aria-label="Menüyü kapat"
        onClick={onClose}
      />
      <aside
        ref={panelRef}
        tabIndex={-1}
        className="anim-slide-in relative z-10 flex h-full w-[min(23rem,88vw)] flex-col bg-bg shadow-2xl outline-none"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <Logo width={120} />
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full text-dim transition-colors hover:bg-paper hover:text-fg"
            onClick={onClose}
            aria-label="Menüyü kapat"
          >
            <IconClose className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-5">
          <form
            onSubmit={search}
            role="search"
            className="mx-2 mb-6 flex items-center gap-2 rounded-full border border-line bg-paper py-1 pr-1 pl-4 focus-within:border-fg"
          >
            <IconSearch className="size-4 shrink-0 text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Ne olmasaydı?"
              aria-label="Sitede ara"
              className="min-w-0 flex-1 border-0 bg-transparent py-1.5 text-sm outline-none"
            />
            <button
              type="submit"
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-white"
              aria-label="Ara"
            >
              <IconArrow className="size-3.5" />
            </button>
          </form>

          <Link
            to="/rastgele"
            search={{ haric: undefined }}
            onClick={onClose}
            className="mx-2 mb-6 flex items-center gap-3 rounded-2xl border border-line px-4 py-3 text-sm font-semibold transition-colors hover:border-fg"
          >
            <IconDice className="size-5 text-brand" />
            Beni şaşırt: rastgele bir senaryo
          </Link>

          <p className="mb-1 px-3 text-xs font-semibold text-muted">Kategoriler</p>
          <ul className="mb-6">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/kategori/$slug"
                  params={{ slug: c.slug }}
                  onClick={onClose}
                  className={`${linkCls} flex items-center gap-3`}
                  activeProps={activeCls}
                >
                  <span className="size-2.5 shrink-0 rounded-full" style={{ background: c.color }} aria-hidden="true" />
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/senin-hayatin-nasil-degisirdi"
            onClick={onClose}
            className="mx-2 mb-6 block rounded-2xl bg-paper p-4 transition-colors hover:bg-line"
          >
            <p className="font-display text-sm font-semibold">Senin hayatın nasıl değişirdi?</p>
            <p className="mt-1 text-xs leading-relaxed text-dim">Kendi "ya olmasaydı" hikâyeni bize gönder.</p>
          </Link>

          <p className="mb-1 px-3 text-xs font-semibold text-muted">Ya Olmasaydı</p>
          <ul className="mb-6">
            {PAGES.map((l) => (
              <li key={l.to}>
                <Link to={l.to} onClick={onClose} className={linkCls} activeProps={activeCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link to="/yazar-ol" onClick={onClose} className="btn-black mx-2 flex">
            <IconUser className="size-4" />
            Yazar ol
          </Link>
        </div>

        <div className="border-t border-line px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <SocialLinks />
            <ThemeToggle className="flex size-9 items-center justify-center rounded-full border border-line text-[1rem] text-fg transition-colors hover:border-fg" />
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
            {LEGAL.map((l) => (
              <li key={l.to}>
                <Link to={l.to} onClick={onClose} className="hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
