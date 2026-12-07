import type { FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { InfoNote } from "@/components/InfoNote";
import { PageHeader } from "@/components/PageHeader";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SITE } from "@/data/site";
import { FormNotice, Honeypot, useFormAction } from "@/components/forms/FormKit";
import { submitFormAction } from "@/lib/interaction-actions";

export const Route = createFileRoute("/yazar-ol")({
  head: () => ({
    meta: [
      { title: "Yazar Ol | Ya Olmasaydı" },
      {
        name: "description",
        content:
          "Ya Olmasaydı ekibine yazar olarak katılın! Özgün senaryolarınızı ve düşündürücü içeriklerinizi bizimle paylaşın.",
      },
    ],
    links: [{ rel: "canonical", href: "https://yaolmasaydi.com/yazar-ol" }],
  }),
  component: WriterPage,
});

function WriterPage() {
  const { status, message, send, sending } = useFormAction();

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "");
    send(
      (guard) =>
        submitFormAction({
          data: { ...guard, kind: "yazar", name: get("name"), email: get("email"), subject: get("topic"), body: get("sample") },
        }),
      form,
    );
  }

  return (
    <SiteLayout>
      <PageHeader title="Yazar ol" kicker="Ekibe katıl" />
      <div className="site-wrap max-w-2xl py-12">
        <p className="text-lg leading-relaxed text-dim">
          Aklında bir "ya olmasaydı" sorusu varsa ve o soruyu sonuna kadar düşünmekten keyif alıyorsan, Ya Olmasaydı'da
          yazabilirsin. Konunun bilimsel ya da tarihsel bir dayanağı olsun, gerisini hayal gücüne bırak.
        </p>

        <h2 className="mt-10 mb-3 font-display text-xl font-semibold">Nasıl bir yazı arıyoruz?</h2>
        <ul className="list-disc space-y-1.5 pl-5 text-dim">
          <li>Sitede daha önce yazılmamış bir konu</li>
          <li>Kendi cümlelerinle yazılmış özgün bir metin; başka siteden kopya ya da yapay zekâ çıktısı olmasın</li>
          <li>Bilgi verdiğin yerlerde güvenilir kaynaklar</li>
        </ul>

        <h2 className="mt-10 mb-3 font-display text-xl font-semibold">Başvuru nasıl oluyor?</h2>
        <ol className="space-y-3">
          {[
            "Aşağıdaki formu doldur. Bir konu önerisi ve o konudan kısa bir paragraf yeterli.",
            "Önerini okuyup sana e-postayla dönüyoruz.",
            "Anlaşırsak yazını birlikte son hâline getirip yayımlıyoruz.",
          ].map((step, i) => (
            <li key={i} className="flex gap-3 text-dim">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-ink font-display text-xs font-semibold text-inverse">
                {i + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>

        <InfoNote title="Formla uğraşmak istemezsen" className="mt-10">
          Başvurunu doğrudan{" "}
          <a href={`mailto:${SITE.email}`} className="font-medium text-brand hover:underline">
            {SITE.email}
          </a>{" "}
          adresine de gönderebilirsin.
        </InfoNote>

        <form onSubmit={submit} className="relative mt-8 space-y-5 rounded-2xl border border-line bg-bg p-6 shadow-(--shadow-post) md:p-8">
          <Honeypot />
          <label className="block text-sm font-medium">
            Ad soyad
            <input name="name" required autoComplete="name" className="input-line mt-1.5" placeholder="Adın ve soyadın" />
          </label>
          <label className="block text-sm font-medium">
            E-posta
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              className="input-line mt-1.5"
              placeholder="ornek@eposta.com"
            />
          </label>
          <label className="block text-sm font-medium">
            Konu önerin
            <input name="topic" required maxLength={200} className="input-line mt-1.5" placeholder="Örn: Ya kahve olmasaydı?" />
          </label>
          <label className="block text-sm font-medium">
            Kısa bir örnek paragraf
            <textarea
              name="sample"
              required
              minLength={30}
              maxLength={20000}
              className="input-line mt-1.5 min-h-36 resize-y"
              placeholder="Bu konuyu nasıl anlatacağını birkaç cümleyle göster..."
            />
          </label>
          <FormNotice status={status} message={message} />
          <button type="submit" disabled={sending} className="btn-black w-full disabled:opacity-60 sm:w-auto">
            {sending ? "Gönderiliyor..." : "Başvuruyu gönder"}
          </button>
        </form>
      </div>
    </SiteLayout>
  );
}
