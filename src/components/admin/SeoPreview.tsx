import { cn } from "@/lib/utils";
import { adminInput, adminLabel } from "./AdminLayout";

interface SeoPanelProps {
  title: string;
  slug: string;
  description: string;
  focusKeyword: string;
  fallbackTitle: string;
  fallbackDescription: string;
  onTitleChange: (v: string) => void;
  onDescriptionChange: (v: string) => void;
  onKeywordChange: (v: string) => void;
}

function Counter({ len, min, max }: { len: number; min: number; max: number }) {
  const state = len === 0 ? "empty" : len < min ? "short" : len > max ? "long" : "ok";
  return (
    <span
      className={cn(
        "text-xs tabular-nums",
        state === "ok" && "text-emerald-600",
        state === "long" && "text-amber-600",
        (state === "short" || state === "empty") && "text-stone-400",
      )}
    >
      {len}/{max}
    </span>
  );
}

/** Google sonuç önizlemesi + SEO alanları */
export function SeoPreview({
  title,
  slug,
  description,
  focusKeyword,
  fallbackTitle,
  fallbackDescription,
  onTitleChange,
  onDescriptionChange,
  onKeywordChange,
}: SeoPanelProps) {
  const shownTitle = title || fallbackTitle || "Yazı başlığı";
  const shownDesc = description || fallbackDescription || "Arama sonucunda görünecek kısa açıklama.";
  const kw = focusKeyword.trim().toLocaleLowerCase("tr");
  const checks = kw
    ? [
        { ok: shownTitle.toLocaleLowerCase("tr").includes(kw), label: "Başlıkta geçiyor" },
        { ok: shownDesc.toLocaleLowerCase("tr").includes(kw), label: "Açıklamada geçiyor" },
        {
          ok: slug.includes(kw.replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s").replace(/ö/g, "o").replace(/ç/g, "c").replace(/\s+/g, "-")),
          label: "Adreste geçiyor",
        },
      ]
    : [];

  return (
    <div className="space-y-4">
      {/* Google önizlemesi */}
      <div className="rounded-lg border border-stone-200 bg-white p-3.5">
        <p className="truncate text-xs text-stone-500">yaolmasaydi.com › {slug || "yazi-adresi"}</p>
        <p className="mt-1 line-clamp-2 text-[17px] leading-snug text-[#1a0dab]">{shownTitle}</p>
        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-stone-600">{shownDesc}</p>
      </div>

      <div>
        <div className="flex items-baseline justify-between">
          <label htmlFor="seo-title" className={adminLabel}>
            SEO başlığı
          </label>
          <Counter len={title.length} min={35} max={60} />
        </div>
        <input
          id="seo-title"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder={fallbackTitle || "Boş bırakılırsa yazı başlığı kullanılır"}
          className={adminInput}
        />
      </div>

      <div>
        <div className="flex items-baseline justify-between">
          <label htmlFor="seo-desc" className={adminLabel}>
            Meta açıklama
          </label>
          <Counter len={description.length} min={120} max={160} />
        </div>
        <textarea
          id="seo-desc"
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          rows={3}
          placeholder={fallbackDescription || "Boş bırakılırsa özet kullanılır"}
          className={cn(adminInput, "resize-none")}
        />
      </div>

      <div>
        <label htmlFor="seo-kw" className={adminLabel}>
          Odak anahtar kelime
        </label>
        <input
          id="seo-kw"
          value={focusKeyword}
          onChange={(e) => onKeywordChange(e.target.value)}
          placeholder="ör. ay olmasaydı"
          className={adminInput}
        />
        {checks.length > 0 ? (
          <ul className="mt-2 space-y-1 text-xs">
            {checks.map((c) => (
              <li key={c.label} className={c.ok ? "text-emerald-600" : "text-stone-400"}>
                {c.ok ? "✓" : "○"} {c.label}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
