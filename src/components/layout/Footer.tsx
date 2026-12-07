import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { IconMail, IconUp } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialLinks";
import { MiniPost } from "@/components/post/MiniPost";
import { NewsletterForm } from "@/components/NewsletterForm";
import { CATEGORIES, LEGAL_LINKS, SITE } from "@/data/site";
import { useSiteLists } from "@/lib/use-site-lists";

const START_YEAR = 2024;

export function Footer() {
  const { editorPicks, liked } = useSiteLists();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 border-t border-line bg-paper text-fg">
      <div className="site-wrap pt-12">
        <NewsletterForm />
      </div>
      <div className="site-wrap grid gap-10 pt-12 pb-14 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_0.8fr] lg:gap-12">
        {/* Marka */}
        <div>
          <Logo width={150} className="mb-4" />
          <p className="max-w-xs text-sm leading-relaxed text-dim">
            Hep var olan bir şey bir gün ortadan kalksa ne olurdu? Bilimden tarihe, doğadan günlük hayata kadar bu
            soruyu soruyor, cevabını birlikte hayal ediyoruz.
          </p>
          <p className="mt-6 mb-3 font-display text-sm font-semibold">Takipte kal</p>
          <SocialLinks />
          <a
            href={`mailto:${SITE.email}`}
            className="mt-5 inline-flex items-center gap-2 text-sm text-dim transition-colors hover:text-fg"
          >
            <IconMail className="size-4" />
            {SITE.email}
          </a>
        </div>

        <FooterList title="Çok okunanlar">
          {liked.map((p) => (
            <MiniPost key={p.slug} post={p} />
          ))}
        </FooterList>

        <FooterList title="Editörün seçtikleri">
          {editorPicks.map((p, i) => (
            <MiniPost key={p.slug} post={p} rank={i + 1} />
          ))}
        </FooterList>

        <nav aria-label="Kategoriler">
          <h2 className="mb-4 font-display text-base font-semibold">Kategoriler</h2>
          <ul className="space-y-2.5 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/kategori/$slug"
                  params={{ slug: c.slug }}
                  className="cat-dot text-sm font-medium text-dim transition-colors hover:text-fg"
                  data-cat={c.slug}
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Kurgu uyarısı */}
      <div className="site-wrap">
        <p className="border-t border-line py-5 text-center text-xs leading-relaxed text-muted">
          Ya Olmasaydı'daki yazılar gerçek bilgilerden yola çıkan kurgu senaryolardır. "Olmasaydı" kısmı hayal
          ürünüdür; bir bilgiyi alıntılamadan önce kaynağından kontrol etmenizi öneririz.
        </p>
      </div>

      {/* Alt şerit */}
      <div className="border-t border-line bg-bg">
        <div className="site-wrap flex flex-col items-center gap-3 py-5 text-xs text-muted lg:flex-row lg:justify-between">
          <p>
            © {START_YEAR}–{year} Ya Olmasaydı. Tüm hakları saklıdır.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="transition-colors hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            Tasarım ve yazılım:{" "}
            <a
              href="https://www.instagram.com/recepaydogaann/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-fg transition-colors hover:text-brand"
            >
              Recep Aydoğan
            </a>
          </p>
        </div>
      </div>

      <BackToTop />
    </footer>
  );
}

function FooterList({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 font-display text-base font-semibold">{title}</h2>
      <ul className="space-y-4">{children}</ul>
    </div>
  );
}

/** Sayfa biraz aşağı kaydırılınca görünen "yukarı çık" düğmesi */
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label="Sayfanın başına dön"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed right-5 bottom-5 z-30 flex size-11 items-center justify-center rounded-full bg-ink text-inverse shadow-lg transition-all duration-300 hover:opacity-85 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <IconUp className="size-5" />
    </button>
  );
}
