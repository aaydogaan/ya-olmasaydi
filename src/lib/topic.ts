/** "Sıra sende" konu önerileri için ortak yardımcılar (istemci ve sunucu) */

const lower = (s: string) => s.toLocaleLowerCase("tr");

/** "Ya paralar olmasaydı?" ya da "para" gibi girişlerden çekirdek konuyu çıkarır */
export function topicCore(input: string): string {
  let s = String(input ?? "")
    .replace(/[?!.,;:"'“”‘’()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  s = s.replace(/^ya\s+/i, "");
  s = s.replace(/\s+(olmasayd[ıi]|olmasa|olsayd[ıi]|olmazsa)$/i, "");
  return s.trim().slice(0, 60);
}

/** Aynı konunun farklı yazımlarını tek anahtarda toplar */
export function topicKey(core: string): string {
  return lower(core).replace(/[^a-zçğıöşü0-9 ]/g, "").replace(/\s+/g, " ").trim();
}

/** Önizleme başlığı: "para" -> "Ya Para Olmasaydı?" */
export function topicTitle(core: string): string {
  const words = core
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toLocaleUpperCase("tr") + w.slice(1));
  return words.length ? `Ya ${words.join(" ")} Olmasaydı?` : "";
}

/**
 * Bir yazı başlığı önerilen konuyla aynı mı? Her aranan kelime başlıktaki bir
 * kelimenin başıyla eşleşmeli ("para" -> "Paralar"), ya da tersi ("paralar" -> "Para").
 */
export function titleMatchesTopic(title: string, core: string): boolean {
  const q = topicKey(core).split(" ").filter((w) => w.length >= 2);
  if (q.length === 0) return false;
  const t = topicKey(topicCore(title)).split(" ").filter(Boolean);
  return q.every((qw) => t.some((tw) => tw.startsWith(qw) || (tw.length >= 3 && qw.startsWith(tw))));
}

/* Herkese açık panoda görünecek önerilerde kaba kelime süzgeci */
const BAD_EXACT = new Set(["amk", "aq", "oç", "göt", "sik", "piç", "mk", "sg"]);
const BAD_PREFIX = ["orospu", "yarrak", "amcık", "amına", "siktir", "sikik", "pezevenk", "yavşak", "kahpe", "ibne", "sürtük", "gavat"];

export function isOffensive(core: string): boolean {
  return topicKey(core)
    .split(" ")
    .some((w) => BAD_EXACT.has(w) || BAD_PREFIX.some((b) => w.startsWith(b)));
}
