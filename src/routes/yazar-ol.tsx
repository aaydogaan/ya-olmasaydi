import type { FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { InfoNote } from "@/components/InfoNote";
import { PageHeader } from "@/components/PageHeader";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { openMailto } from "@/lib/utils";
import { SITE } from "@/data/site";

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
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    openMailto(SITE.email, `Yazar başvurusu: ${get("name")}`, {
      "Ad Soyad": get("name"),
      "E-posta": get("email"),
      "Konu önerisi": get("topic"),
      "Örnek paragraf": get("sample"),
    });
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

        <InfoNote title="Başvurular şimdilik e-postayla" className="mt-10">
          Formu gönderdiğinde e-posta uygulaman, bilgilerin dolu hâlde açılır; gönder tuşuna basman yeterli. İstersen
          doğrudan{" "}
          <a href={`mailto:${SITE.email}`} className="font-medium text-brand hover:underline">
            {SITE.email}
          </a>{" "}
          adresine de yazabilirsin.
        </InfoNote>

        <form onSubmit={submit} className="mt-8 space-y-5 rounded-2xl border border-line bg-bg p-6 shadow-(--shadow-post) md:p-8">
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
            <input name="topic" required className="input-line mt-1.5" placeholder="Örn: Ya kahve olmasaydı?" />
          </label>
          <label className="block text-sm font-medium">
            Kısa bir örnek paragraf
            <textarea
              name="sample"
              required
              className="input-line mt-1.5 min-h-36 resize-y"
              placeholder="Bu konuyu nasıl anlatacağını birkaç cümleyle göster..."
            />
          </label>
          <button type="submit" className="btn-black w-full sm:w-auto">
            Başvuruyu gönder
          </button>
        </form>
      </div>
    </SiteLayout>
  );
}
