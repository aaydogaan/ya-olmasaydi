import type { FormEvent } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { InfoNote } from "@/components/InfoNote";
import { PageHeader } from "@/components/PageHeader";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { openMailto } from "@/lib/utils";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/senin-hayatin-nasil-degisirdi")({
  head: () => ({
    meta: [
      { title: "Senin Hayatın Nasıl Değişirdi? - Ya Olmasaydı" },
      {
        name: "description",
        content:
          "Dünyada var olan bir şey bir gün yok olsa senin hayatın nasıl değişirdi? Kendi özgün senaryonuzu bizimle paylaşın.",
      },
    ],
    links: [{ rel: "canonical", href: "https://yaolmasaydi.com/senin-hayatin-nasil-degisirdi" }],
  }),
  component: StoryPage,
});

function StoryPage() {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    openMailto(SITE.email, `Hikâyem: ${get("first")} ${get("last")}`, {
      "Ad Soyad": `${get("first")} ${get("last")}`,
      "E-posta": get("email"),
      "Bizi nereden duydu": get("source"),
      "Hikâye": get("story"),
    });
  }

  return (
    <SiteLayout>
      <PageHeader title="Senin hayatın nasıl değişirdi?" kicker="Sıra sende" />
      <div className="site-wrap max-w-2xl py-12">
        <div className="mb-8 overflow-hidden rounded-2xl border border-line shadow-sm">
          <img
            src="/images/banner-senin.jpg"
            alt="Senin hayatın nasıl değişirdi?"
            width={1000}
            height={200}
            className="h-auto w-full object-cover"
          />
        </div>

        <p className="text-lg leading-relaxed text-dim">
          Hep var olduğunu düşündüğün bir şey bir sabah ortadan kalksa, senin günün nasıl geçerdi? Telefonun, en sevdiğin
          yemek, belki her gün yürüdüğün yol. Onu düşünüp bize yazmanı istiyoruz.
        </p>
        <p className="mt-4 leading-relaxed text-dim">
          Uzun olması gerekmiyor, birkaç paragraf yeter. Gerçek bir anından yola çıkarsan hikâyen daha canlı olur.
        </p>

        <InfoNote title="Gelen hikâyeler nerede yayımlanıyor?" className="mt-8">
          Okurlardan gelen hikâyeleri topluyoruz. Seçtiklerimizi düzenleyip{" "}
          <Link
            to="/kategori/$slug"
            params={{ slug: "sizden-gelenler" }}
            className="font-medium text-brand hover:underline"
          >
            Sizden Gelenler
          </Link>{" "}
          bölümünde yayımlıyoruz.
        </InfoNote>

        <form onSubmit={submit} className="mt-8 space-y-5 rounded-2xl border border-line bg-bg p-6 shadow-(--shadow-post) md:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              Ad
              <input name="first" required autoComplete="given-name" className="input-line mt-1.5" />
            </label>
            <label className="block text-sm font-medium">
              Soyad
              <input name="last" required autoComplete="family-name" className="input-line mt-1.5" />
            </label>
          </div>
          <label className="block text-sm font-medium">
            E-posta
            <input name="email" type="email" required autoComplete="email" className="input-line mt-1.5" />
          </label>
          <label className="block text-sm font-medium">
            Bizi nereden duydun?
            <select name="source" className="input-line mt-1.5" defaultValue="">
              <option value="" disabled>
                Seç
              </option>
              <option>Instagram</option>
              <option>X (Twitter)</option>
              <option>Facebook</option>
              <option>Google araması</option>
              <option>Arkadaş tavsiyesi</option>
              <option>Diğer</option>
            </select>
          </label>
          <label className="block text-sm font-medium">
            Hikâyen
            <textarea
              name="story"
              required
              className="input-line mt-1.5 min-h-40 resize-y"
              placeholder="Ya ... olmasaydı, benim hayatım..."
            />
          </label>
          <button type="submit" className="btn-black w-full sm:w-auto">
            Hikâyemi gönder
          </button>
          <p className="text-xs text-muted">
            Gönder'e bastığında e-posta uygulaman, yazdıkların hazır şekilde açılır. Göndermen yeterli.
          </p>
        </form>
      </div>
    </SiteLayout>
  );
}
