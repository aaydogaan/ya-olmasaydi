export const SITE = {
  name: "Ya Olmasaydı",
  tagline:
    "Hazır olun, dünyanın en ilginç hikayeleri sizlerle! ‘Ya Olmasaydı‘ serimizde sıra dışı konuları keşfedin.",
  email: "hello@yaolmasaydi.com",
  copyright: `© 2024–${new Date().getFullYear()} Ya Olmasaydı. Tüm hakları saklıdır.`,
  social: {
    x: "https://x.com/yaolmasaydicom/",
    facebook:
      "https://www.facebook.com/people/Ya-Olmasayd%C4%B1/61560369372118/",
    instagram: "https://www.instagram.com/yaolmasaydicom/",
  },
} as const;

export type CategorySlug =
  | "doga-ve-evren"
  | "canlilar-ve-ekosistem"
  | "tarih-ve-medeniyet"
  | "bilim-ve-teknoloji"
  | "kultur-ve-sanat"
  | "fantastik"
  | "gunluk-yasam"
  | "sizden-gelenler";

export const CATEGORIES: {
  slug: CategorySlug;
  name: string;
  color: string;
  description: string;
  /** Arama motorları için 120-160 karakterlik açıklama */
  seoDescription: string;
}[] = [
  {
    slug: "doga-ve-evren",
    name: "Doğa ve Evren",
    color: "#191970",
    description: "Evrenin derinliklerine ve doğanın gizemlerine dair içerikler.",
    seoDescription:
      "Güneş, Ay, gezegenler, mevsimler ve doğa olayları olmasaydı dünya nasıl olurdu? Evrenin ve doğanın gizemlerine dair düşündüren ya olmasaydı senaryoları.",
  },
  {
    slug: "canlilar-ve-ekosistem",
    name: "Canlılar ve Ekosistem",
    color: "#228b22",
    description: "Doğa ve ekosistem üzerine düşündürücü senaryolar.",
    seoDescription:
      "Arılar, kuşlar, ormanlar ya da denizler olmasaydı ne olurdu? Canlılar ve ekosistem dengesi üzerine bilimsel temelli ya olmasaydı senaryoları.",
  },
  {
    slug: "tarih-ve-medeniyet",
    name: "Tarih ve Medeniyet",
    color: "#daa520",
    description: "Tarihin ve medeniyetin yokluğunda dünya nasıl olurdu?",
    seoDescription:
      "İstanbul fethedilmeseydi, Osmanlı yıkılmasaydı ya da matbaa icat edilmeseydi? Tarihin akışını değiştiren olayların alternatif senaryoları.",
  },
  {
    slug: "bilim-ve-teknoloji",
    name: "Bilim ve Teknoloji",
    color: "#0074d9",
    description: "Bilimsel ve teknolojik gelişmelerin yokluğunda hayat nasıl olurdu?",
    seoDescription:
      "Elektrik, internet, antibiyotik ya da Einstein olmasaydı hayat nasıl olurdu? Bilim ve teknolojinin yokluğunu sorgulayan ya olmasaydı yazıları.",
  },
  {
    slug: "kultur-ve-sanat",
    name: "Kültür ve Sanat",
    color: "#001f3f",
    description: "Kültür ve sanat dünyasının olmadığını hayal etmek.",
    seoDescription:
      "Müzik, kitaplar, Mona Lisa ya da Shakespeare olmasaydı? Kültür ve sanatın hayatımızdan çıktığı bir dünyayı hayal eden ya olmasaydı yazıları.",
  },
  {
    slug: "fantastik",
    name: "Fantastik",
    color: "#ff7633",
    description: "Hayal gücünün sınırlarını zorlayan senaryolar.",
    seoDescription:
      "Aşk, rüyalar, hafıza ya da bilinç olmasaydı ne olurdu? Hayal gücünün sınırlarını zorlayan fantastik ya olmasaydı senaryoları.",
  },
  {
    slug: "gunluk-yasam",
    name: "Günlük Yaşam",
    color: "#09659b",
    description: "Günlük hayatın içinde hep var olan şeylerin eksikliği.",
    seoDescription:
      "Soyadı, plastik, cam ya da tuz olmasaydı günlük hayatımız nasıl değişirdi? Her gün kullandığımız şeylerin yokluğunu hayal eden yazılar.",
  },
  {
    slug: "sizden-gelenler",
    name: "Sizden Gelenler",
    color: "#ea3535",
    description: "Ziyaretçilerimizin hayal gücünü kullanarak önerdiği özel içerikler.",
    seoDescription:
      "Okurlarımızın gönderdiği hikâyeler: Bir şey olmasaydı onların hayatı nasıl değişirdi? Ziyaretçilerimizin kaleminden ya olmasaydı senaryoları.",
  },
];

export const NAV_LEFT = [
  CATEGORIES[0],
  CATEGORIES[1],
  CATEGORIES[2],
] as const;

export const NAV_RIGHT = [
  CATEGORIES[3],
  CATEGORIES[4],
  CATEGORIES[5],
] as const;

export const MOBILE_CATEGORIES = [
  CATEGORIES[3],
  CATEGORIES[1],
  CATEGORIES[0],
  CATEGORIES[2],
  CATEGORIES[6],
  CATEGORIES[7],
  CATEGORIES[5],
];

export const PAGE_LINKS = [
  { href: "/ya-podcast", label: "Ya Olmasaydı Podcast" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/yazar-ol", label: "Yazar Ol" },
  { href: "/iletisim", label: "İletişim" },
  { href: "/sartlar-ve-kosullar", label: "Şartlar ve Koşullar" },
  { href: "/gizlilik-politikasi", label: "Gizlilik Politikası" },
];

export const LEGAL_LINKS = [
  { href: "/oneriler", label: "Senaryo istekleri" },
  { href: "/sartlar-ve-kosullar", label: "Şartlar ve Koşullar" },
  { href: "/gizlilik-politikasi", label: "Gizlilik Politikası" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
];

export type AuthorSlug = "recep" | "selman";

export const AUTHORS: Record<
  AuthorSlug,
  {
    slug: AuthorSlug;
    name: string;
    initials: string;
    role: string;
    bio: string;
    avatar: string;
    /** Yazarın kendi profilleri (E-E-A-T için Person.sameAs) */
    sameAs: string[];
  }
> = {
  recep: {
    slug: "recep",
    name: "Recep Aydoğan",
    initials: "RA",
    role: "Kurucu & Yazar",
    bio: "Ya Olmasaydı'nın kurucularından. Tasarım, içerik, SEO ve teknik altyapı.",
    avatar: "/images/Recep-rastgel.webp",
    sameAs: ["https://www.instagram.com/recepaydogaann/"],
  },
  selman: {
    slug: "selman",
    name: "Selman Aydoğan",
    initials: "SA",
    role: "Tasarım & Yazar",
    bio: "Ya Olmasaydı görsel tasarım ve içerik yazarı.",
    avatar: "/images/selman-rastgel.webp",
    sameAs: ["https://www.instagram.com/_selmanaydgn/"],
  },
};

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}
