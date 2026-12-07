import type { FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SITE } from "@/data/site";
import { FormNotice, Honeypot, useFormAction } from "@/components/forms/FormKit";
import { submitFormAction } from "@/lib/interaction-actions";

export const Route = createFileRoute("/iletisim")({
  head: () => ({
    meta: [
      { title: "İletişim - Ya Olmasaydı" },
      {
        name: "description",
        content:
          "Ya Olmasaydı ekibiyle iletişime geçin. Soru, öneri ve iş birliği talepleriniz için bize ulaşabilirsiniz.",
      },
      { property: "og:title", content: "İletişim - Ya Olmasaydı" },
      {
        property: "og:description",
        content:
          "Ya Olmasaydı ekibiyle iletişime geçin. Soru, öneri ve iş birliği talepleriniz için bize ulaşabilirsiniz.",
      },
      { property: "og:url", content: "https://yaolmasaydi.com/iletisim" },
    ],
    links: [{ rel: "canonical", href: "https://yaolmasaydi.com/iletisim" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { status, message, send, sending } = useFormAction();

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "");
    send(
      (guard) =>
        submitFormAction({
          data: { ...guard, kind: "iletisim", name: get("name"), email: get("email"), subject: get("subject"), body: get("message") },
        }),
      form,
    );
  }

  return (
    <SiteLayout>
      <PageHeader title="İletişim" />
      <div className="site-wrap max-w-xl py-12">
        <p className="mb-8 text-dim">
          Bir sorun, önerin ya da aklında bir "ya olmasaydı" konusu mu var? Formu doldurabilir ya da doğrudan{" "}
          <a className="text-accent" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>{" "}
          adresine yazabilirsin.
        </p>
        <form
          onSubmit={submit}
          className="relative space-y-5 rounded-2xl border border-line bg-bg p-6 shadow-(--shadow-post) md:p-8"
        >
          <Honeypot />
          <label className="block text-sm font-medium">
            Adın
            <input name="name" required maxLength={100} autoComplete="name" className="input-line mt-1.5" />
          </label>
          <label className="block text-sm font-medium">
            E-posta adresin
            <input name="email" type="email" required autoComplete="email" className="input-line mt-1.5" />
          </label>
          <label className="block text-sm font-medium">
            Konu
            <input name="subject" required maxLength={200} className="input-line mt-1.5" />
          </label>
          <label className="block text-sm font-medium">
            Mesajın
            <textarea name="message" required minLength={5} maxLength={5000} className="input-line mt-1.5 min-h-32 resize-y" />
          </label>
          <FormNotice status={status} message={message} />
          <button type="submit" disabled={sending} className="btn-black disabled:opacity-60">
            {sending ? "Gönderiliyor..." : "Gönder"}
          </button>
        </form>
      </div>
    </SiteLayout>
  );
}
