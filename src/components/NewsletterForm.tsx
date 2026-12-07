import type { FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { subscribeAction } from "@/lib/interaction-actions";
import { FormNotice, Honeypot, useFormAction } from "@/components/forms/FormKit";
import { cn } from "@/lib/utils";

/** E-posta bülteni kayıt kutusu */
export function NewsletterForm({
  title = "Yeni yazılardan haberdar ol",
  text = "Yeni bir yazı yayımladığımızda e-postana kısa bir haber gelsin. Reklam yok, istediğin zaman ayrılabilirsin.",
  className,
}: {
  title?: string;
  text?: string;
  className?: string;
}) {
  const { status, message, send, sending } = useFormAction();

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = String(new FormData(form).get("email") ?? "");
    send((guard) => subscribeAction({ data: { ...guard, email } }), form);
  }

  return (
    <div className={cn("rounded-2xl border border-line bg-bg p-6 md:p-8", className)}>
      <p className="font-display text-xl font-semibold text-fg">{title}</p>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-dim">{text}</p>
      {status === "done" ? (
        <FormNotice status={status} message={message} className="mt-5" />
      ) : (
        <form onSubmit={submit} className="relative mt-5">
          <Honeypot />
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="sr-only" htmlFor="bulten-eposta">
              E-posta adresin
            </label>
            <input
              id="bulten-eposta"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="E-posta adresin"
              className="h-11 min-w-0 flex-1 rounded-full border border-line bg-paper px-5 text-sm text-fg outline-none transition placeholder:text-muted focus:border-fg"
            />
            <button type="submit" disabled={sending} className="btn-black h-11 shrink-0 disabled:opacity-60">
              {sending ? "Kaydediliyor..." : "Abone ol"}
            </button>
          </div>
          <FormNotice status={status} message={message} className="mt-3" />
          <p className="mt-3 text-xs text-muted">
            Abone olarak{" "}
            <Link to="/gizlilik-politikasi" className="underline hover:text-fg">
              gizlilik politikasını
            </Link>{" "}
            kabul etmiş olursun.
          </p>
        </form>
      )}
    </div>
  );
}
