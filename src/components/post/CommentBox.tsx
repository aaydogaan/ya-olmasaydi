import type { FormEvent } from "react";
import type { CommentItem } from "@/lib/post-format";
import { submitCommentAction } from "@/lib/interaction-actions";
import { FormNotice, Honeypot, useFormAction } from "@/components/forms/FormKit";

/** Yeni yorumlarda tam zaman (UTC), eski WordPress yorumlarında sadece tarih var */
function commentDate(at: string) {
  const d = at.includes("T") ? new Date(at) : new Date(`${at.slice(0, 10)}T12:00:00Z`);
  return d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul" });
}

/**
 * Yorumlar: onaylanmış yeni yorumlar ve eski WordPress yorumları birlikte
 * listelenir. Yeni yorumlar yönetim panelinden onaylanınca görünür.
 */
export function CommentBox({ slug, comments }: { slug: string; comments: CommentItem[] }) {
  const { status, message, send, sending } = useFormAction();

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const get = (k: string) => String(fd.get(k) ?? "");
    send(
      (guard) =>
        submitCommentAction({ data: { ...guard, slug, name: get("name"), email: get("email"), body: get("body") } }),
      form,
    );
  }

  return (
    <section className="mt-12 border-t border-line pt-10" aria-labelledby="yorumlar">
      <h2 id="yorumlar" className="font-display text-2xl font-semibold">
        {comments.length > 0 ? `${comments.length} yorum` : "Yorumlar"}
      </h2>

      <form onSubmit={submit} className="relative mt-5 space-y-4 rounded-2xl border border-line bg-paper p-5">
        <p className="text-sm text-dim">
          {comments.length > 0 ? "Sen ne düşünüyorsun?" : "İlk yorumu sen yaz."} Yorumlar onaylandıktan sonra
          yayımlanır, e-posta adresin görünmez.
        </p>
        <Honeypot />
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            Adın
            <input name="name" required minLength={2} maxLength={60} autoComplete="name" className="input-line mt-1.5" />
          </label>
          <label className="block text-sm font-medium">
            E-posta <span className="font-normal text-muted">(isteğe bağlı)</span>
            <input name="email" type="email" maxLength={254} autoComplete="email" className="input-line mt-1.5" />
          </label>
        </div>
        <label className="block text-sm font-medium">
          Yorumun
          <textarea
            name="body"
            required
            minLength={3}
            maxLength={2000}
            rows={4}
            className="input-line mt-1.5 min-h-28 resize-y"
          />
        </label>
        <FormNotice status={status} message={message} />
        <button type="submit" disabled={sending} className="btn-black disabled:opacity-60">
          {sending ? "Gönderiliyor..." : "Yorumu gönder"}
        </button>
      </form>

      {comments.length > 0 ? (
        <ul className="mt-6 space-y-4">
          {comments.map((c, i) => (
            <li key={i} className="rounded-xl border border-line bg-bg p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-sm font-semibold text-fg">{c.name}</p>
                {c.at ? (
                  <time dateTime={c.at} className="text-[0.7rem] text-muted">
                    {commentDate(c.at)}
                  </time>
                ) : null}
              </div>
              <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-dim">{c.text}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
