import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SocialLinks } from "@/components/SocialLinks";
import { Avatar } from "@/components/post/Avatar";
import { AUTHORS, CATEGORIES, SITE } from "@/data/site";
import { getPublicAllPostsAction } from "@/lib/public-actions";

const DESCRIPTION =
  "Ya Olmasaydı, hep var olan şeylerin yokluğunu hayal eden bir blog. 2024'te kuruldu, TRT ve Aydın Doğan Genç İletişimciler yarışmalarında birincilik aldı.";

const AWARDS = [
  {
    title: "TRT Geleceğin İletişimcileri Yarışması",
    result: "Birincilik, 2024",
    text: "2024'te katıldığımız TRT Geleceğin İletişimcileri Yarışması'nda birinci olduk.",
    image: "https://cdn.yaolmasaydi.com/2024/11/TRT1-e1731606793981.webp",
    alt: "TRT Geleceğin İletişimcileri Yarışması ödül töreni",
    link: { href: "https://youtu.be/yoSSkSmgtp0?t=4877", label: "Ödül törenini izle" },
  },
  {
    title: "Aydın Doğan Genç İletişimciler Yarışması",
    result: "İnternet Yayıncılığı dalında birincilik",
    text: "34. Genç İletişimciler Yarışması'nda İnternet Sitesi / İnternet Yayıncılığı dalında birinciliği Ya Olmasaydı aldı.",
    image: "https://cdn.yaolmasaydi.com/2025/03/aydin-dogan-odul.webp",
    alt: "Aydın Doğan Genç İletişimciler Yarışması ödülü",
    link: {
      href: "https://genciletisimcileryarismasi.com/34-yarisma-sonuclari/#contest_17_1",
      label: "Yarışma sonuçlarını gör",
    },
  },
];

/** Kurucu ortak; sitede yazar sayfası olmadığı için ayrı tutuluyor. */
const CO_FOUNDER = { name: "Muhammed Furkan Yağız", initials: "MY", role: "Kurucu ortak" };

const PERSONAL_INSTAGRAM: Record<string, string> = {
  recep: "https://www.instagram.com/recepaydogaann/",
  selman: "https://www.instagram.com/_selmanaydgn/",
};

export const Route = createFileRoute("/hakkimizda")({
  loader: async () => {
    const posts = await getPublicAllPostsAction();
    return { postCount: posts.length };
  },
  head: () => ({
    meta: [
      { title: "Hakkımızda | Ya Olmasaydı" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Hakkımızda | Ya Olmasaydı" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://yaolmasaydi.com/hakkimizda" },
    ],
    links: [{ rel: "canonical", href: "https://yaolmasaydi.com/hakkimizda" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: "https://yaolmasaydi.com/hakkimizda",
          name: "Hakkımızda",
          description: DESCRIPTION,
          mainEntity: {
            "@id": "https://yaolmasaydi.com/#organization",
            "@type": "Organization",
            name: "Ya Olmasaydı",
            foundingDate: "2024-03-03",
            founder: [
              ...Object.values(AUTHORS).map((a) => ({
                "@type": "Person",
                name: a.name,
                url: `https://yaolmasaydi.com/author/${a.slug}`,
              })),
              { "@type": "Person", name: CO_FOUNDER.name },
            ],
            award: AWARDS.map((a) => `${a.title} (${a.result})`),
          },
        }),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { postCount } = Route.useLoaderData();
  const stats = [
    { value: "Mart 2024", label: "Yayında" },
    { value: `${postCount}+`, label: "Yazı" },
    { value: String(CATEGORIES.length), label: "Kategori" },
    { value: "2", label: "Birincilik ödülü" },
  ];

  return (
    <SiteLayout>
      <PageHeader title="Hakkımızda" kicker="Ya Olmasaydı" />

      <div className="site-wrap max-w-3xl py-12">
        <p className="font-display text-2xl leading-snug font-semibold text-fg md:text-[1.75rem]">
          Elektrik olmasaydı, Ay olmasaydı, hiç müzik olmasaydı... Hep var olan şeylerin yokluğunu hayal ediyor, sonra
          bunun dünyayı nasıl değiştireceğini yazıyoruz.
        </p>
        <p className="mt-5 leading-relaxed text-dim">
          Ya Olmasaydı'yı 3 Mart 2024'te Recep Aydoğan, Selman Aydoğan ve Muhammed Furkan Yağız kurdu. Her yazı gerçek bir bilgiyle başlıyor:
          bir şeyin ne işe yaradığını, nereden geldiğini anlatıyoruz. Sonra o şeyi ortadan kaldırıp neler olabileceğini
          düşünüyoruz. Amacımız hem eğlendirmek hem de okurken "bunu hiç düşünmemiştim" dedirtmek.
        </p>

        <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col rounded-2xl bg-paper px-4 py-5 text-center">
              <dt className="order-2 mt-1 text-xs text-muted">{s.label}</dt>
              <dd className="font-display text-xl font-semibold text-fg">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="border-y border-line bg-paper py-14">
        <div className="site-wrap max-w-5xl">
          <h2 className="mb-2 text-center font-display text-2xl font-semibold">Ödüllerimiz</h2>
          <p className="mx-auto mb-8 max-w-xl text-center text-sm text-dim">
            Katıldığımız iki iletişim yarışmasında da birinciliği aldık.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {AWARDS.map((a) => (
              <article key={a.title} className="overflow-hidden rounded-2xl border border-line bg-bg shadow-(--shadow-post)">
                <img src={a.image} alt={a.alt} className="h-56 w-full object-cover" loading="lazy" decoding="async" />
                <div className="p-6">
                  <p className="font-display text-sm font-semibold text-brand">{a.result}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-dim">{a.text}</p>
                  <a href={a.link.href} target="_blank" rel="noopener noreferrer" className="read-more mt-4">
                    {a.link.label} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="site-wrap max-w-3xl py-14">
        <h2 className="mb-6 font-display text-2xl font-semibold">Ekip</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {Object.values(AUTHORS).map((a) => (
            <div key={a.slug} className="rounded-2xl border border-line p-5">
              <div className="flex items-center gap-4">
                <Avatar slug={a.slug} size={60} link={false} />
                <div>
                  <p className="font-display text-base font-semibold text-fg">{a.name}</p>
                  <p className="text-xs font-medium text-muted">{a.role}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-dim">{a.bio}</p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                <Link to="/author/$slug" params={{ slug: a.slug }} className="read-more">
                  Yazıları <span aria-hidden="true">→</span>
                </Link>
                {PERSONAL_INSTAGRAM[a.slug] ? (
                  <a href={PERSONAL_INSTAGRAM[a.slug]} target="_blank" rel="noopener noreferrer" className="read-more">
                    Instagram <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>
            </div>
          ))}
          <div className="rounded-2xl border border-line p-5">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="inline-flex size-[60px] shrink-0 items-center justify-center rounded-full bg-fg font-display text-lg font-semibold text-inverse"
              >
                {CO_FOUNDER.initials}
              </span>
              <div>
                <p className="font-display text-base font-semibold text-fg">{CO_FOUNDER.name}</p>
                <p className="text-xs font-medium text-muted">{CO_FOUNDER.role}</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-dim">
              Ya Olmasaydı'yı Recep ve Selman'la birlikte kurdu.
            </p>
          </div>
        </div>

        <h2 className="mt-14 mb-3 font-display text-2xl font-semibold">Neler yazıyoruz?</h2>
        <p className="mb-5 leading-relaxed text-dim">
          Konularımız evrenden günlük hayata kadar uzanıyor. Okurlarımızın gönderdiği hikâyeler de Sizden Gelenler
          bölümünde yer alıyor.
        </p>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} to="/kategori/$slug" params={{ slug: c.slug }} className="cat-pill" data-cat={c.slug}>
              {c.name}
            </Link>
          ))}
        </div>

        <div className="mt-14 rounded-2xl bg-neutral-950 p-7 text-white md:p-9 dark:border dark:border-line">
          <h2 className="font-display text-2xl font-semibold">Bize ulaş</h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/75">
            Bir konu önerin, iş birliği fikrin ya da sadece söylemek istediğin bir şey varsa yaz. Yazı ekibine katılmak
            istersen başvuru sayfamız açık.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={`mailto:${SITE.email}`} className="btn-black bg-white text-neutral-950 hover:bg-white/90">
              {SITE.email}
            </a>
            <Link
              to="/yazar-ol"
              className="inline-flex items-center rounded-full border border-white/30 px-5 py-2.5 font-display text-sm font-semibold transition-colors hover:bg-white/10"
            >
              Yazar ol
            </Link>
          </div>
          <SocialLinks className="mt-6 [&_.social-icon]:border-white/20 [&_.social-icon]:bg-transparent [&_.social-icon]:text-white [&_.social-icon:hover]:bg-white [&_.social-icon:hover]:text-neutral-950" />
        </div>
      </div>
    </SiteLayout>
  );
}
