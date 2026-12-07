import type { FormEvent } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { InfoNote } from "@/components/InfoNote";
import { PageHeader } from "@/components/PageHeader";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { FormNotice, Honeypot, useFormAction } from "@/components/forms/FormKit";
import { submitFormAction } from "@/lib/interaction-actions";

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
  const { status, message, send, sending } = useFormAction();

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "");
    send(
      (guard) =>
        submitFormAction({
          data: {
            ...guard,
            kind: "hikaye",
            name: `${get("first")} ${get("last")}`.trim(),
            email: get("email"),
            body: get("story"),
            extra: { "Bizi nereden duydu": get("source") },
          },
        }),
      form,
    );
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

        <form onSubmit={submit} className="relative mt-8 space-y-5 rounded-2xl border border-line bg-bg p-6 shadow-(--shadow-post) md:p-8">
          <Honeypot />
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
              minLength={30}
              maxLength={20000}
              className="input-line mt-1.5 min-h-40 resize-y"
              placeholder="Ya ... olmasaydı, benim hayatım..."
            />
          </label>
          <FormNotice status={status} message={message} />
          <button type="submit" disabled={sending} className="btn-black w-full disabled:opacity-60 sm:w-auto">
            {sending ? "Gönderiliyor..." : "Hikâyemi gönder"}
          </button>
        </form>
      </div>
    </SiteLayout>
  );
}
