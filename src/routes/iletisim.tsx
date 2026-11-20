import type { FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { openMailto } from "@/lib/utils";
import { SITE } from "@/data/site";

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
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    openMailto(SITE.email, get("subject") || "Ya Olmasaydı iletişim", {
      "Ad": get("name"),
      "E-posta": get("email"),
      "Mesaj": get("message"),
    });
  }

  return (
    <SiteLayout>
      <PageHeader title="İletişim" />
      <div className="site-wrap max-w-xl py-12">
        <p className="mb-8 text-dim">
          Soru, öneri veya “ya olmasaydı” konunuz mu var? Formu doldurun ya da doğrudan{" "}
          <a className="text-accent" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>{" "}
          adresine yazın.
        </p>
        <form onSubmit={submit} className="space-y-5">
          <label className="block text-sm">
            Adınız
            <input name="name" required className="input-line" />
          </label>
          <label className="block text-sm">
            E-posta adresiniz
            <input name="email" type="email" required className="input-line" />
          </label>
          <label className="block text-sm">
            Konu
            <input name="subject" required className="input-line" />
          </label>
          <label className="block text-sm">
            İletiniz (tercihe bağlı)
            <textarea name="message" className="input-line min-h-32 resize-y" />
          </label>
          <button type="submit" className="btn-black">
            Gönder
          </button>
        </form>
        <p className="mt-3 text-xs text-muted">
          Gönder'e bastığınızda e-posta uygulamanız bilgileriniz hazır şekilde açılır; tek yapmanız gereken göndermek.
        </p>
      </div>
    </SiteLayout>
  );
}
