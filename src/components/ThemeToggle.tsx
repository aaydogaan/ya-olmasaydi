import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const KEY = "yo-theme";

/**
 * Sayfa çizilmeden önce çalışan küçük betik: kayıtlı tercihi, yoksa cihazın
 * ayarını uygular. Böylece gece modunda açılışta beyaz ekran yanıp sönmez.
 */
export const THEME_BOOT_SCRIPT = `(function(){try{var t=localStorage.getItem("${KEY}");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;

export function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(KEY, next ? "dark" : "light");
    } catch {
      /* gizli sekme vb. */
    }
    setDark(next);
  }

  const label = dark ? "Gündüz moduna geç" : "Gece moduna geç";

  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className={cn(className)}>
      {/* İlk çizimde ikon belli değil; hidrasyon uyumsuzluğu olmasın diye ikisi de CSS ile seçiliyor */}
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-[1.1em] dark:hidden">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="hidden size-[1.1em] dark:block">
        <circle cx="12" cy="12" r="4" />
        <path
          d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
