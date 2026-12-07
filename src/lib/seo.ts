/** Arama sonuçlarında başlık/açıklama uzunluklarını düzenleyen yardımcılar. */

const BRAND = "Ya Olmasaydı";
const BRAND_SUFFIX = ` | ${BRAND}`;
/** Google masaüstünde ~60 karakterden sonrasını keser */
const TITLE_MAX = 60;
/** ~155-160 karakterden sonrası "..." ile kesilir */
const DESC_MAX = 158;

/**
 * Kısa başlıklara site adını ekler ("Ya Spor Olmasaydı? | Ya Olmasaydı").
 * Zaten markayı içeren ya da eklenince çok uzayacak başlıklara dokunmaz.
 */
export function seoTitle(title: string): string {
  const t = title.trim();
  if (!t) return BRAND;
  const lower = t.toLocaleLowerCase("tr");
  const brandLower = BRAND.toLocaleLowerCase("tr");
  if (lower.endsWith(brandLower)) return t;
  if (t.length + BRAND_SUFFIX.length > TITLE_MAX) return t;
  return t + BRAND_SUFFIX;
}

/** Açıklamayı kelime sınırında ~158 karaktere kısaltır. */
export function clampDescription(desc: string, max = DESC_MAX): string {
  const d = desc.replace(/\s+/g, " ").trim();
  if (d.length <= max) return d;
  const cut = d.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.!?–-]+$/, "")}…`;
}
