/** Yazı sonu anketinin sorusu ve seçenekleri (istemci ve sunucu ortak). */

export const POLL_OPTIONS = ["Daha iyi olurdu", "Daha kötü olurdu", "Pek bir şey değişmezdi"] as const;

/** "Ya Matbaa Olmasaydı?" → "matbaa" */
export function pollTopic(title: string): string | null {
  const m = title.trim().match(/^ya\s+(.+?)\s+olmasayd[ıi]\s*\??$/i);
  return m ? m[1].toLocaleLowerCase("tr") : null;
}

export function pollQuestion(title: string): string {
  const topic = pollTopic(title);
  return topic
    ? `Sence ${topic} olmasaydı dünya nasıl bir yer olurdu?`
    : "Sence bu senaryo gerçek olsaydı dünya nasıl bir yer olurdu?";
}

export type PollResult = { counts: number[]; total: number };
