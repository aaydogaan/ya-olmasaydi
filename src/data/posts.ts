import {
  AUTHORS,
  CATEGORIES,
  type AuthorSlug,
  type CategorySlug,
} from "./site";

export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  category: CategorySlug;
  author: AuthorSlug;
  publishedAt: string;
  comments: number;
  excerpt: string;
  image?: string | null;
  /** Yazı gövdesi. Statik yazılarda burada YOK; sunucuda
   *  src/data/posts-content.server.ts'den yüklenir (bkz. getPublicPostAction). */
  content?: ContentBlock[] | string;
  /** Önceden hesaplanmış okuma süresi (dk) */
  readMinutes?: number;
  tags: string[];
  hero?: boolean;
  homepage?: boolean;
  seo?: {
    title: string;
    description: string;
    focus_keyword?: string;
  };
};

export const POSTS: Post[] = [
  {
    "slug": "ya-renkler-olmasaydi",
    "title": "Ya Renkler Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "selman",
    "publishedAt": "2024-03-14",
    "comments": 0,
    "excerpt": "Dünyayı siyah beyaz bir film gibi hayal edin. Her şey gri tonlardadır, gökyüzü soluk bir beyaza çalar ve çiçekler tamamen renksizdir. İşte bu, renklerin olmadığ...",
    "image": "2024/03/ya-renkler-olmasaydi.webp",
    "hero": true,
    "homepage": true,
    "tags": [
      "renkler",
      "renkler olmasaydı ne olurdu"
    ],
    "seo": {
      "title": "Ya Renkler Olmasaydı?",
      "description": "Renklerin olmadığı bir dünya nasıl bir yer olurdu? 'Ya Renkler Olmasaydı' serimizde, renklerin büyülü dünyasını keşfedin.",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-kuslar-olmasaydi",
    "title": "Ya Kuşlar Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "selman",
    "publishedAt": "2024-03-14",
    "comments": 2,
    "excerpt": "Gözlerinizi kapatın ve kuş seslerini hayal edin. Cıvıltılar, ötücü sesler, kanat çırpışları... Bu sesler olmadan dünya çok farklı bir yer olurdu....",
    "image": "2024/03/ya-kuslar-olmasaydi.webp",
    "hero": true,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Kuşlar Olmasaydı?",
      "description": "Gökyüzünde kuşların kanat çırpmadığı bir dünya düşünün. 'Ya Kuşlar Olmasaydı' serimizde, özgürlüğün ve huzurun sembolü olan kuşları keşfedin.",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-dunya-olmasaydi",
    "title": "Ya Dünya Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "selman",
    "publishedAt": "2024-03-14",
    "comments": 0,
    "excerpt": "Bir an için gözlerinizi kapatın ve hayal edin; gökyüzünde parlayan yıldızlar var, fakat hiçbiri bizim evimiz olan Dünya değil. Ya Dünya olmasaydı? Hayat nasıl o...",
    "image": "2024/03/dunya-olmasaydi.avif",
    "hero": true,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Dünya Olmasaydı?",
      "description": "Dünya olmasaydı, yaşamın anlamı ne olurdu? 'Ya Dünya Olmasaydı' serimizde, evrenin merkezinde bir yolculuğa çıkın.",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-yildizlar-olmasaydi",
    "title": "Ya Yıldızlar Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "selman",
    "publishedAt": "2024-03-14",
    "comments": 0,
    "excerpt": "Gece gökyüzüne baktığınızda gördüğünüz o parlak ışıklar olmadan bir dünyayı hayal edin. Işık, yol gösterici olur çoğu zaman. Yolumuzu bulmak ve kaybolmamak için...",
    "image": "2024/03/ya-yildizlar-olmasaydi.webp",
    "hero": true,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Yıldızlar Olmasaydı?",
      "description": "Yıldızlar olmasaydı, evrenin gizemi nasıl aydınlanırdı? 'Ya Yıldızlar Olmasaydı' serimizde, evrenin sonsuzluğunu sorgulayın.",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-arilar-olmasaydi",
    "title": "Ya Arılar Olmasaydı?",
    "category": "canlilar-ve-ekosistem",
    "author": "selman",
    "publishedAt": "2024-05-21",
    "comments": 0,
    "excerpt": "Arılar, doğanın en çalışkan işçileri. Peki ya bir gün hepsi ortadan kaybolsaydı? Bu küçük yaratıkların eksikliği hayatımızı nasıl etkilerdi? Gelin, bu senaryonu...",
    "image": "2024/05/ya-arilar-olmasaydi.avif",
    "hero": true,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Arılar Olmasaydı?",
      "description": "Doğanın en önemli işçileri olan arılar olmasaydı, doğa nasıl etkilenebilirdi? 'Ya Arılar Olmasaydı' serimizde, doğal dengeyi keşfedin.",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-ruyalar-olmasaydi",
    "title": "Ya Rüyalar Olmasaydı?",
    "category": "fantastik",
    "author": "selman",
    "publishedAt": "2024-05-21",
    "comments": 6,
    "excerpt": "Rüyalar, uykunun büyülü dünyasında bizi farklı evrenlere taşıyan gizemli yolculuklardır. Bir an için gözlerimizi kapattığımızda, bilinçaltımızın derinliklerinde...",
    "image": "2024/05/ya-ruyalar-olmasaydi.avif",
    "hero": false,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Rüyalar Olmasaydı?",
      "description": "Rüyalar olmasaydı, insan hayatı nasıl değişirdi? 'Ya Rüyalar Olmasaydı' serimizde, zihnin sınırlarını araştırın.",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-yansimalar-olmasaydi",
    "title": "Ya Yansımalar Olmasaydı?",
    "category": "bilim-ve-teknoloji",
    "author": "recep",
    "publishedAt": "2024-05-23",
    "comments": 1,
    "excerpt": "Hiç Yansıma Olmasaydı?...",
    "image": "2024/05/ya-yansimalar-olmasaydi.avif",
    "hero": false,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Yansımalar Olmasaydı?",
      "description": "Işığın yansımaları olmadan dünya nasıl bir yer olurdu? 'Ya Yansımalar Olmasaydı' serimizde, ışığın gizemlerini keşfedin.",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-yercekimi-olmasaydi",
    "title": "Ya Yerçekimi Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "recep",
    "publishedAt": "2024-05-23",
    "comments": 0,
    "excerpt": "Bir an için gözlerinizi kapatın ve hayal edin: Yerçekimi yok. Bu basit gibi görünen olgu, hayatımızı kökten değiştiren bir güce sahip. Peki, yerçekimi olmasaydı...",
    "image": "2024/05/ya-yercekimi-olmasaydi-1.avif",
    "hero": true,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Yerçekimi Olmasaydı?",
      "description": "Yerçekimi olmasaydı, dünya nasıl bir yer olurdu? 'Ya Yerçekimi Olmasaydı' serimizde, evrenin temel kuvvetlerini sorgulayın.",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-newton-olmasaydi",
    "title": "Ya Newton Olmasaydı?",
    "category": "bilim-ve-teknoloji",
    "author": "recep",
    "publishedAt": "2024-05-23",
    "comments": 0,
    "excerpt": "Alternatif Bir Dünyada Newton'suz Hayat...",
    "image": "2024/05/ya-newton-olmasaydi.avif",
    "hero": true,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Newton Olmasaydı?",
      "description": "Fizik ve matematikte devrim yapmış Newton olmasaydı, bilim nereye giderdi? 'Ya Newton Olmasaydı' serimizde, bilimin evrimini sorgulayın.",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-istanbul-fethedilmeseydi",
    "title": "Ya İstanbul Fethedilmeseydi?",
    "category": "tarih-ve-medeniyet",
    "author": "selman",
    "publishedAt": "2024-05-23",
    "comments": 0,
    "excerpt": "1453 yılı, dünya tarihi açısından büyük bir dönüm noktasıdır. Bu yıl, Fatih Sultan Mehmet’in liderliğindeki Osmanlı İmparatorluğu, Bizans İmparatorluğu’nun başk...",
    "image": "2024/05/ya-istanbul-fethedilmeseydi1.avif",
    "hero": true,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya İstanbul Fethedilmeseydi?",
      "description": "Peki ya Fatih Sultan Mehmet İstanbul'u fethetmeseydi? Tarihin akışını değiştirecek bu senaryoyu ve olası sonuçlarını keşfetmek için hemen tıklayın.",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-yalanlar-olmasaydi",
    "title": "Ya Yalanlar Olmasaydı?",
    "category": "gunluk-yasam",
    "author": "recep",
    "publishedAt": "2024-05-24",
    "comments": 0,
    "excerpt": "Yalanlar, insanlık tarihinin en eski ve karmaşık sorunlarından biridir. Hayatımızın her alanında, ilişkilerimizden siyasete, iş dünyasından medyaya kadar yalanl...",
    "image": "2024/05/ya-yalanlar-olmasaydi.avif",
    "hero": true,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Yalanlar Olmasaydı?",
      "description": "Bir dünyada yalan olmadığını düşünmek mümkün mü? 'Ya Yalanlar Olmasaydı' serimizde, gerçeğin önemini ve gücünü keşfedin.",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-sesler-olmasaydi",
    "title": "Ya Sesler Olmasaydı?",
    "category": "gunluk-yasam",
    "author": "selman",
    "publishedAt": "2024-05-24",
    "comments": 1,
    "excerpt": "Gözlerinizi kapatın ve bir an için tüm seslerin kaybolduğunu hayal edin. Çevrenizdeki kuş cıvıltıları, dalgaların huzur verici sesi, sevdiklerinizin neşeli kahk...",
    "image": "2024/05/ya-sesler-olmasaydi1.avif",
    "hero": false,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Sesler Olmasaydı?",
      "description": "Sessizliğin hakim olduğu bir dünya hayal edin. 'Ya Sesler Olmasaydı' serimizde, seslerin büyüsünü ve etkisini keşfedin.",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-agaclar-olmasaydi",
    "title": "Ya Ağaçlar Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "selman",
    "publishedAt": "2024-05-24",
    "comments": 0,
    "excerpt": "Hayatın ne kadar farklı olacağını hiç düşündünüz mü? Her gün farkında olmadan yanından geçtiğimiz, gölgesinde serinlediğimiz ağaçlar, aslında dünyamız için ne k...",
    "image": "2024/05/ya-agaclar-olmasaydi.avif",
    "hero": true,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Ağaçlar Olmasaydı?",
      "description": "Doğanın sessiz kahramanları olan ağaçların olmadığı bir dünya nasıl olurdu? 'Ya Ağaçlar Olmasaydı' serimizde, doğanın büyüleyici gücünü keşfedin.",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-zaman-kavrami-olmasaydi",
    "title": "Ya Zaman Kavramı Olmasaydı?",
    "category": "gunluk-yasam",
    "author": "selman",
    "publishedAt": "2024-05-25",
    "comments": 0,
    "excerpt": "Hiç düşündünüz mü, zaman kavramı olmasaydı hayatımız nasıl olurdu? Saatlerin tik takları, takvimlerin sayfaları, doğum günleri, yıldönümleri... Tüm bunlar yok o...",
    "image": "2024/05/ya-zaman-kavrami-olmasaydiq.avif",
    "hero": false,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Zaman Kavramı Olmasaydı?",
      "description": "Hiç düşündünüz mü, zaman kavramı olmasaydı hayatımız nasıl olurdu? Saatlerin tik takları, takvimlerin sayfaları, doğum günleri, yıldönümleri.",
      "focus_keyword": "Ya Zaman kavramı olmasaydı"
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-kadinlar-olmasaydi",
    "title": "Ya Kadınlar Olmasaydı?",
    "category": "fantastik",
    "author": "selman",
    "publishedAt": "2024-05-26",
    "comments": 0,
    "excerpt": "Düşünsenize, bir sabah uyandınız ve dünya tamamen değişmiş. Ne mi değişmiş? Kadınlar yok! Hadi bu senaryonun neler getirebileceğine bir bakalım....",
    "image": "2024/05/ya-kadinlar-olmasaydi.webp",
    "hero": false,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Kadınlar Olmasaydı?",
      "description": "Düşünsenize, bir sabah uyandınız ve dünya tamamen değişmiş. Ne mi değişmiş? Kadınlar yok! Ya Kadınlar Olmasaydı neler olurdu sizce?",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-gunes-olmasaydi",
    "title": "Ya Güneş Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "selman",
    "publishedAt": "2024-05-27",
    "comments": 0,
    "excerpt": "Bir an için durun ve hayal edin. Gökyüzüne baktığınızda sizi ısıtan, gündüzü aydınlatan o devasa ışık kaynağı yok. Sabah olmuyor, gün doğmuyor, zaman adeta duru...",
    "image": "2024/05/ya-gunes-olmasaydi1.avif",
    "hero": false,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Güneş Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-erkekler-olmasaydi",
    "title": "Ya Erkekler Olmasaydı?",
    "category": "fantastik",
    "author": "selman",
    "publishedAt": "2024-05-29",
    "comments": 0,
    "excerpt": "Düşünün ki bir sabah uyandınız ve dünya üzerindeki tüm erkekler kaybolmuş. Bir yandan ilginç, bir yandan da ürkütücü değil mi? \"Erkeksiz bir dünya nasıl olurdu?...",
    "image": "2024/05/ya-erkekler-olmasaydi.avif",
    "hero": false,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Erkekler Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-mevsimler-olmasaydi",
    "title": "Ya Mevsimler Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "selman",
    "publishedAt": "2024-05-30",
    "comments": 0,
    "excerpt": "Mevsimler, günlük hayatımızın vazgeçilmez bir parçası. İlkbaharın canlılığı, yazın sıcaklığı, sonbaharın huzuru ve kışın soğuğu... Peki, hiç düşündünüz mü, ya m...",
    "image": "2024/05/ya-mevsimler-olmasaydi1.avif",
    "hero": true,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Mevsimler Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-paralar-olmasaydi",
    "title": "Ya Paralar Olmasaydı?",
    "category": "fantastik",
    "author": "selman",
    "publishedAt": "2024-05-30",
    "comments": 0,
    "excerpt": "Düşünsenize, sabah kahvenizi almak için kafenin önünde bekliyorsunuz ve kasaya yaklaştığınızda, cüzdanınızda para olmadığını fark ediyorsunuz. Ama durun, bu bir...",
    "image": "2024/05/ya-paralar-olmasaydi.avif",
    "hero": true,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Paralar Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-fotosentez-olmasaydi",
    "title": "Ya Fotosentez Olmasaydı?",
    "category": "canlilar-ve-ekosistem",
    "author": "selman",
    "publishedAt": "2024-05-30",
    "comments": 0,
    "excerpt": "Gözlerinizi kapatın ve bitkilerin olmadığı bir dünya hayal edin. Yemyeşil ormanlar, rengarenk çiçekler, geniş yapraklı ağaçlar… Hepsi birer hayal olurdu....",
    "image": "2024/05/fotosentez-olmasaydi.webp",
    "hero": true,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Fotosentez Olmasaydı?",
      "description": "Bu dünyanın en büyük mucizelerinden biri olan fotosentez olmasaydı, neler olurdu? Gelin, bu ilginç sorunun peşine düşelim.",
      "focus_keyword": "Fotosentez olmasaydı"
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-duygularimiz-olmasaydi",
    "title": "Ya Duygularımız Olmasaydı?",
    "category": "gunluk-yasam",
    "author": "selman",
    "publishedAt": "2024-06-02",
    "comments": 0,
    "excerpt": "Hayatımızın her anında duygularımızın ne kadar etkili olduğunu hiç düşündünüz mü? Sabah uyandığınızda hissettiğiniz huzur, bir arkadaşınıza sarıldığınızda duydu...",
    "image": "2024/06/ya-duygularimiz-olmasaydi.avif",
    "hero": false,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Duygularımız Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-olum-olmasaydi",
    "title": "Ya Ölüm Olmasaydı?",
    "category": "fantastik",
    "author": "selman",
    "publishedAt": "2024-06-03",
    "comments": 0,
    "excerpt": "Ölüm, yaşamın kaçınılmaz bir gerçeği. Doğarız, büyürüz ve bir gün hayatımız sona erer. Ancak, bir an için hayal edin: Ölüm diye bir şey olmasaydı, dünya nasıl b...",
    "image": "2024/06/ya-olum-olmasaydi.avif",
    "hero": false,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Ölüm Olmasaydı?",
      "description": "Ölüm, hayatın kaçınılmaz bir gerçeği. Doğarız, büyürüz ve bir gün hayatımız sona erer. Ancak, hayal edin: Ölüm diye bir şey olmasaydı?",
      "focus_keyword": ""
    },
    "readMinutes": 5
  },
  {
    "slug": "ya-atom-bombasi-olmasaydi",
    "title": "Ya Atom Bombası Olmasaydı?",
    "category": "tarih-ve-medeniyet",
    "author": "selman",
    "publishedAt": "2024-06-04",
    "comments": 0,
    "excerpt": "Düşünsenize, dünya tarihinde dönüm noktası olmuş olaylardan biri, atom bombasının kullanılması. Peki ya atom bombası olmasaydı? Gelin, bu olasılığı birlikte keş...",
    "image": "2024/06/ya-atom-bombasi-olmasaydi.avif",
    "hero": false,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Atom Bombası Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-mona-lisa-olmasaydi",
    "title": "Ya Mona Lisa Olmasaydı?",
    "category": "kultur-ve-sanat",
    "author": "selman",
    "publishedAt": "2024-06-04",
    "comments": 0,
    "excerpt": "Gözlerinizi kapatın ve sanat tarihinin en ikonik tablolarından biri olan Mona Lisa'nın hiç var olmadığını hayal edin. O ünlü gülümsemesi, gözlerindeki gizem ve ...",
    "image": "2024/06/ya-mona-lisa-olmasaydi.avif",
    "hero": false,
    "homepage": true,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Mona Lisa Olmasaydı?",
      "description": "Gözlerinizi kapatın ve sanat tarihinin en ikonik tablolarından biri olan Mona Lisa'nın hiç var olmadığını hayal edin.",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-shakespeare-olmasaydi",
    "title": "Ya Shakespeare Olmasaydı?",
    "category": "kultur-ve-sanat",
    "author": "selman",
    "publishedAt": "2024-06-04",
    "comments": 0,
    "excerpt": "William Shakespeare, dünyayı tiyatro ve edebiyat aracılığıyla büyüleyen ve etkisi yüzyıllardır süren bir deha. Peki ya Shakespeare hiç var olmasaydı? Dünyanın e...",
    "image": "2024/06/ya-shakespeare-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Shakespeare Olmasaydı?",
      "description": "Dünyanın en ünlü oyun yazarı ve şairi William Shakespeare olmasaydı, sanat ve edebiyat nasıl şekillenir, hayatlarımız nasıl farklı olurdu?",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-dinler-olmasaydi",
    "title": "Ya Dinler Olmasaydı?",
    "category": "tarih-ve-medeniyet",
    "author": "selman",
    "publishedAt": "2024-06-05",
    "comments": 0,
    "excerpt": "Dinler olmasaydı, toplumların nasıl şekilleneceğini hayal etmek ilginç bir deney. İnsanlık tarihi boyunca dinler, toplumsal düzenin sağlanmasında, sanat ve kült...",
    "image": "2024/06/ya-dinler-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Dinler Olmasaydı?",
      "description": "Dinler olmasaydı dünya nasıl olurdu? Toplumsal düzen, sanat, ahlaki değerler ve siyaset nasıl şekillenir, modern dünya nasıl etkilenirdi?",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-osmanli-yikilmasaydi",
    "title": "Ya Osmanlı Yıkılmasaydı?",
    "category": "tarih-ve-medeniyet",
    "author": "selman",
    "publishedAt": "2024-06-06",
    "comments": 0,
    "excerpt": "Osmanlı İmparatorluğu......",
    "image": "2024/06/ya-osmanli-yikilmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Osmanlı Yıkılmasaydı?",
      "description": "Osmanlı İmparatorluğu yıkılmasaydı dünya nasıl bir yer olurdu? Orta Doğu’nun siyasi haritası, küresel ve kültürel yapı nasıl şekillenirdi?",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-bulutlar-olmasaydi",
    "title": "Ya Bulutlar Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "selman",
    "publishedAt": "2024-06-07",
    "comments": 0,
    "excerpt": "Bulutlar Olmasaydı Dünya Nasıl Olurdu?...",
    "image": "2024/06/ya-bulutlar-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Bulutlar Olmasaydı?",
      "description": "Gökyüzüne baktığınızda, bulutların beyaz ve pamuksu görüntüsü size ne hissettiriyor? Peki, ya bulutlar hiç olmasaydı?",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-dinozorlar-hic-yok-olmasaydi",
    "title": "Ya Dinozorlar Hiç Yok Olmasaydı?",
    "category": "canlilar-ve-ekosistem",
    "author": "selman",
    "publishedAt": "2024-06-10",
    "comments": 0,
    "excerpt": "Herkes dinozorları sever, değil mi? Bu dev yaratıklar, milyonlarca yıl önce dünyamızı yönetti ve sonra bir anda yok oldular. Peki, ya o büyük felaket hiç yaşanm...",
    "image": "2024/06/ya-dinozorlar-hic-yok-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Dinozorlar Hiç Yok Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-insanlar-olmasaydi",
    "title": "Ya İnsanlar Olmasaydı?",
    "category": "canlilar-ve-ekosistem",
    "author": "selman",
    "publishedAt": "2024-06-24",
    "comments": 0,
    "excerpt": "Dünya, insanlar olmadan nasıl bir yer olurdu hiç düşündünüz mü? Belki de bu soruyu sormak, kendimizi ve çevremizi daha iyi anlamamıza yardımcı olabilir. Bu ilgi...",
    "image": "2024/06/ya-insanlar-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya İnsanlar Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-ay-olmasaydi",
    "title": "Ya Ay Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "recep",
    "publishedAt": "2024-06-25",
    "comments": 1,
    "excerpt": "Gece gökyüzüne baktığımızda Ay’ı görmek bize o kadar doğal gelir ki, onun hep orada olduğunu varsayarız. Oysa Ay, Dünya’nın sıradan bir süsü değil; gezegenimizi...",
    "image": "2024/06/ya-ay-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Ay Olmasaydı?",
      "description": "Peki ya Ay olmasaydı? Gelgitlerin durduğu, günlerin 6 saate düştüğü ve mevsimlerin kaosa sürüklendiği bir Dünya'da neler olurdu? İşte Ay'ın yokluğuna dair 5 çarpıcı gerçek.",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-depremler-olmasaydi",
    "title": "Ya Depremler Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "recep",
    "publishedAt": "2024-06-28",
    "comments": 0,
    "excerpt": "Dünya, sürekli hareket halinde olan ve değişen bir gezegen. Bu hareketlerin en dramatik ve yıkıcı olanlarından biri de depremler. Peki ya depremler hiç olmasayd...",
    "image": "2024/06/ya-depremler-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Depremler Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-muzik-olmasaydi",
    "title": "Ya Müzik Olmasaydı?",
    "category": "kultur-ve-sanat",
    "author": "recep",
    "publishedAt": "2024-06-30",
    "comments": 0,
    "excerpt": "Müzik, insanlık tarihinin en eski ve en evrensel sanat formlarından biridir. Duygularımızı ifade etmek, bir araya gelmek, eğlenmek ve hatta yas tutmak için müzi...",
    "image": "2024/06/ya-muzik-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Müzik Olmasaydı?",
      "description": "",
      "focus_keyword": "müzik olmasaydı"
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-bakteriler-olmasaydi",
    "title": "Ya Bakteriler Olmasaydı?",
    "category": "canlilar-ve-ekosistem",
    "author": "recep",
    "publishedAt": "2024-07-04",
    "comments": 7,
    "excerpt": "Düşünün ki, sabah uyandığınızda bir şeylerin farklı olduğunu hissediyorsunuz. Evdeki bitkiler solmuş, yemekler tuhaf kokuyor, hatta hava bile garip geliyor. Bir...",
    "image": "2024/07/ya-bakteriler-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Bakteriler Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-vucudumuzda-su-olmasaydi",
    "title": "Ya Vücudumuzda Su Olmasaydı?",
    "category": "fantastik",
    "author": "recep",
    "publishedAt": "2024-07-12",
    "comments": 1,
    "excerpt": "Su, hayatın temel taşlarından biridir. Ama hiç düşündünüz mü, vücudumuzda su olmasaydı ne olurdu? Gelin bu ilginç senaryoyu hep birlikte keşfedelim!...",
    "image": "2024/07/vucudumuzda-su-olmasaydi-ne-olurdu3.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Vücudumuzda Su Olmasaydı?",
      "description": "Vücudumuzdaki tüm su bir anda buharlaşıyor. İlk saniyede ne olur? Peki ya bir dakika sonra? Gözlerinizi kapatıp hayal etmesi bile güç olan bu senaryonun başrolü olmaya hazır mısınız?",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-radyasyon-olmasaydi",
    "title": "Ya Radyasyon Olmasaydı?",
    "category": "bilim-ve-teknoloji",
    "author": "recep",
    "publishedAt": "2024-07-17",
    "comments": 0,
    "excerpt": "Radyasyon Nedir?...",
    "image": "2024/07/ya-radyasyon-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Radyasyon Olmasaydı?",
      "description": "Radyasyonun olmadığı bir dünya nasıl olurdu? Nükleer enerji, tıp ve uzay araştırmalarının nasıl etkileneceğini keşfedin.",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-kanunlar-olmasaydi",
    "title": "Ya Kanunlar Olmasaydı?",
    "category": "gunluk-yasam",
    "author": "recep",
    "publishedAt": "2024-07-22",
    "comments": 7,
    "excerpt": "Bir sabah uyandığınızda dünyada hiçbir kanun kalmamış! Trafik ışıkları çalışmıyor, marketlerde sıra yok, herkes istediği gibi davranıyor. İlk başta kulağa özgür...",
    "image": "2024/07/ya-kanunlar-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Kanunlar Olmasaydı?",
      "description": "Bir sabah uyandığınızda dünyada hiçbir kanun kalmamış! Trafik ışıkları çalışmıyor, marketlerde sıra yok, nasıl olurdu?",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-cinsiyet-kavrami-olmasaydi",
    "title": "Ya Cinsiyet Kavramı Olmasaydı?",
    "category": "gunluk-yasam",
    "author": "recep",
    "publishedAt": "2024-07-26",
    "comments": 0,
    "excerpt": "Dünya üzerinde yaşadığımız her an, bizi biz yapan sayısız kavramın etkisi altındayız. Bunlardan biri de cinsiyet. Doğduğumuz andan itibaren hayatımızın her alan...",
    "image": "2024/07/ya-cinsiyetler-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Cinsiyet Kavramı Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-hayvanlar-olmasaydi",
    "title": "Ya Hayvanlar Olmasaydı?",
    "category": "canlilar-ve-ekosistem",
    "author": "recep",
    "publishedAt": "2024-08-01",
    "comments": 0,
    "excerpt": "Hayvanlar Yoksa Dünya Nasıl Olurdu?...",
    "image": "2024/08/ya-hayvanlar-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Hayvanlar Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 5
  },
  {
    "slug": "ya-tatlar-olmasaydi",
    "title": "Ya Tatlar Olmasaydı?",
    "category": "gunluk-yasam",
    "author": "recep",
    "publishedAt": "2024-08-08",
    "comments": 3,
    "excerpt": "Tat almak, hayatımızın vazgeçilmez bir parçasıdır. En sevdiğimiz yemeklerin tadı, tatlı bir dondurmanın serinliği ya da ekşi bir limonun yüzümüzde oluşturduğu i...",
    "image": "2024/08/ya-tatlar-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Tatlar Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-gece-olmasaydi",
    "title": "Ya Gece Olmasaydı?",
    "category": "fantastik",
    "author": "recep",
    "publishedAt": "2024-08-14",
    "comments": 2,
    "excerpt": "Gözlerinizi kapatın ve bir an için hiç kararmayan bir dünyayı hayal edin. Güneş sürekli tepemizde, gökyüzü hep aydınlık, yıldızlar ise sadece hayallerde. Geceni...",
    "image": "2024/08/ya-gece-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Gece Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-atmosfer-olmasaydi",
    "title": "Ya Atmosfer Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "recep",
    "publishedAt": "2024-08-24",
    "comments": 0,
    "excerpt": "Dışarıya adım attığınızda ciğerlerinize dolan o taze hava, gökyüzündeki mavi ve bulutlu manzaralar, güneşin tatlı ısısı… Tüm bunları sağlayan, etrafımızı saran ...",
    "image": "2024/08/ya-atmosfer-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Atmosfer Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-gunduz-olmasaydi",
    "title": "Ya Gündüz Olmasaydı?",
    "category": "fantastik",
    "author": "recep",
    "publishedAt": "2024-08-26",
    "comments": 0,
    "excerpt": "Hepimiz sabah uyandığımızda pencereyi açıp gün ışığının içeri dolmasını severiz, değil mi? Güneşli bir gün enerjik hissetmemizi sağlar, bizi dışarı çıkmaya, işl...",
    "image": "2024/08/ya-gunduz-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Gündüz Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 5
  },
  {
    "slug": "ya-diller-olmasaydi",
    "title": "Ya Diller Olmasaydı?",
    "category": "kultur-ve-sanat",
    "author": "recep",
    "publishedAt": "2024-08-29",
    "comments": 0,
    "excerpt": "Düşünsenize, bir sabah uyanıyorsunuz ve birdenbire herkesin konuştuğu tüm diller yok olmuş! Ne yazılı bir kelime, ne bir sesli iletişim, ne de bir işaret dili… ...",
    "image": "2024/08/ya-diller-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Diller Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-ates-olmasaydi",
    "title": "Ya Ateş Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "recep",
    "publishedAt": "2024-09-06",
    "comments": 0,
    "excerpt": "Hepimiz ateşin hayatımızda ne kadar önemli olduğunu biliyoruz, değil mi? Düşünsenize, soğuk bir kış günü, sıcacık bir sobanın yanında oturmak ya da kamp yaparke...",
    "image": "2024/09/ates-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Ateş Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "busenin-hikayesi",
    "title": "Buse'nin Hikayesi",
    "category": "sizden-gelenler",
    "author": "recep",
    "publishedAt": "2024-09-10",
    "comments": 0,
    "excerpt": "Kedimin kaybolduğunu öğrendiğimde, hayatımdaki en yakınım olan insanlardan birini kaybetmişim gibi bir acı hissettiğimi çok net hatırlıyorum. Bu acıyı, evcil bi...",
    "image": "2024/09/sakiz-kedi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Buse'nin Hikayesi",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-sifir-olmasaydi",
    "title": "Ya Sıfır Olmasaydı?",
    "category": "tarih-ve-medeniyet",
    "author": "recep",
    "publishedAt": "2024-09-11",
    "comments": 4,
    "excerpt": "Hayatımızın hemen her alanında karşımıza çıkan ve oldukça sıradan görünen bir sayı var: Sıfır! Telefon numaralarımızda, para hesaplarımızda, matematik derslerin...",
    "image": "2024/09/ya-sifir-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Sıfır Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "aysenurun-hikayesi",
    "title": "Ayşenur'un Hikayesi",
    "category": "sizden-gelenler",
    "author": "recep",
    "publishedAt": "2024-09-12",
    "comments": 0,
    "excerpt": "Sıfır, Hindistan’da 5. yüzyılda icat edildi ve hiçbir şeyi gösteren dairesel bir sembol olarak kullanıldı. Bu sembole Shunya adı verildi. Harezmi, sıfırı matema...",
    "image": "2024/09/harezmi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ayşenur'un Hikayesi",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "yasinin-hikayesi",
    "title": "Yasin'in Hikayesi",
    "category": "sizden-gelenler",
    "author": "recep",
    "publishedAt": "2024-09-12",
    "comments": 0,
    "excerpt": "İnsanlığın bilinen ilk icadı ateştir. Belki de iki taşın birbirine sürtünmesinden bu yana milyarlarca ateş yakıldı. Yemeğimizi pişirdik, soğuktan korunduk, gece...",
    "image": "2024/09/ates-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Yasin'in Hikayesi",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-van-gogh-olmasaydi",
    "title": "Ya Van Gogh Olmasaydı?",
    "category": "kultur-ve-sanat",
    "author": "selman",
    "publishedAt": "2024-09-17",
    "comments": 0,
    "excerpt": "Kulağını kesen dahi, acı çeken sanatçı, hayatı boyunca sadece bir tablo satan adam... Vincent Van Gogh denince aklımıza gelen ilk şeyler bunlar olabilir. Fakat ...",
    "image": "2024/09/van-gogh-yildiz-gecesi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Van Gogh Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 5
  },
  {
    "slug": "ya-hafiza-olmasaydi",
    "title": "Ya Hafıza Olmasaydı?",
    "category": "gunluk-yasam",
    "author": "recep",
    "publishedAt": "2024-09-21",
    "comments": 0,
    "excerpt": "Hayal edin bir sabah uyandınız ve dünkü kahvaltınızda ne yediğinizi hatırlamıyorsunuz. Aslında, dünkü günü hatırlamıyorsunuz! Hatta daha da garibi, kahvaltı yap...",
    "image": "2024/09/21-Eylul-Dunya-Alzheimer-Gunu.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Hafıza Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 5
  },
  {
    "slug": "ya-karincalar-olmasaydi",
    "title": "Ya Karıncalar Olmasaydı?",
    "category": "canlilar-ve-ekosistem",
    "author": "recep",
    "publishedAt": "2024-09-19",
    "comments": 1,
    "excerpt": "Dünyada kaç tane karınca olduğunu hiç düşündünüz mü? Bu minik canlılar, belki de en çok göz ardı edilen varlıklar arasında yer alıyor, ama karıncaların dünya ek...",
    "image": "2024/09/Karincalar-olmasaydi-1.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Karıncalar Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 5
  },
  {
    "slug": "ya-ask-olmasaydi",
    "title": "Ya Aşk Olmasaydı?",
    "category": "fantastik",
    "author": "recep",
    "publishedAt": "2024-09-23",
    "comments": 0,
    "excerpt": "Düşünsenize, dünya üzerindeki tüm şarkılar, filmler, şiirler bir anda sessizleşiyor. \"Seni seviyorum\" demek ortadan kayboluyor, kalp atışları hızlanmıyor, eller...",
    "image": "2024/09/ya-ask-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Aşk Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 5
  },
  {
    "slug": "ilaydanin-hikayesi",
    "title": "İlayda'nın Hikayesi",
    "category": "sizden-gelenler",
    "author": "recep",
    "publishedAt": "2024-09-26",
    "comments": 0,
    "excerpt": "Ya Gece Olmasaydı - İlayda'nın Hikayesi...",
    "image": "2024/09/ilayda.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "İlayda'nın Hikayesi",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-bilinc-olmasaydi",
    "title": "Ya Bilinç Olmasaydı?",
    "category": "bilim-ve-teknoloji",
    "author": "recep",
    "publishedAt": "2024-10-01",
    "comments": 0,
    "excerpt": "Merhaba sevgili okur! Şöyle derin bir nefes al, gözlerini bir an kapat ve kendine sor: Bilinç olmasaydı, dünya nasıl bir yer olurdu? Bu ilginç soru, zihinlerin ...",
    "image": "2024/10/ya-bilinc-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Bilinç Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 5
  },
  {
    "slug": "ya-harfler-olmasaydi",
    "title": "Ya Harfler Olmasaydı?",
    "category": "tarih-ve-medeniyet",
    "author": "recep",
    "publishedAt": "2024-10-29",
    "comments": 2,
    "excerpt": "Bir düşünelim: Sabah uyanıyorsunuz, telefonunuza uzanıyorsunuz ve ekranda beliren bildirimleri okumak için gözlerinizi kısarak bakıyorsunuz. Ama bir sorun var… ...",
    "image": "2024/10/Harfler-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Harfler Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 5
  },
  {
    "slug": "ya-galaksi-olmasaydi",
    "title": "Ya Galaksi Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "recep",
    "publishedAt": "2024-11-05",
    "comments": 0,
    "excerpt": "Gözlerimizi gökyüzüne çevirdiğimizde yıldızların eşsiz parıltısını, birbirine ince ipliklerle bağlıymış gibi görünen yıldız kümelerini ve bazen de çıplak gözle ...",
    "image": "2024/11/galaksi-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Galaksi Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-surtunme-olmasaydi",
    "title": "Ya Sürtünme Olmasaydı?",
    "category": "bilim-ve-teknoloji",
    "author": "recep",
    "publishedAt": "2024-11-14",
    "comments": 0,
    "excerpt": "Sürtünme... Günlük hayatta çoğumuzun pek de üzerinde düşünmediği bir kavram. Fakat, bir an için hayatımızdan sürtünmeyi çıkardığımızı hayal edin. Ne olurdu ders...",
    "image": "2024/11/ya-surtunme-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Sürtünme Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "kevserin-hikayesi",
    "title": "Kevser'in Hikayesi",
    "category": "sizden-gelenler",
    "author": "recep",
    "publishedAt": "2024-11-15",
    "comments": 0,
    "excerpt": "Rüyalarım olmasaydı hayatım nasıl olurdu, diye çok düşünürüm......",
    "image": "2024/11/dilanur1.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Rüyalar olmasaydı?"
    ],
    "seo": {
      "title": "Kevser'in Hikayesi",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-notalar-olmasaydi",
    "title": "Ya Notalar Olmasaydı?",
    "category": "kultur-ve-sanat",
    "author": "recep",
    "publishedAt": "2024-11-21",
    "comments": 0,
    "excerpt": "Hayal edin, bir pazar sabahı… Elinizde kahve, sevdiğiniz bir müzik çalıyor. O ritimler, melodiler, belki de sözler sizi başka diyarlara götürüyor. Ama bir düşün...",
    "image": "2024/11/ya-notalar-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "müzik",
      "notalar"
    ],
    "seo": {
      "title": "Ya Notalar Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-devletler-olmasaydi",
    "title": "Ya Devletler Olmasaydı?",
    "category": "tarih-ve-medeniyet",
    "author": "recep",
    "publishedAt": "2024-11-28",
    "comments": 0,
    "excerpt": "Hiç şöyle bir durup düşündünüz mü: Dünya, devletlerin olmadığı bir yer olsaydı nasıl olurdu? Şehirler, köyler, ülkeler; bayraklar, sınırlar, pasaportlar... Tüm ...",
    "image": "2024/11/devletler-olmasaydi.avif",
    "hero": false,
    "homepage": false,
    "tags": [
      "devletsiz",
      "devletler"
    ],
    "seo": {
      "title": "Ya Devletler Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-kitaplar-olmasaydi",
    "title": "Ya Kitaplar Olmasaydı?",
    "category": "kultur-ve-sanat",
    "author": "recep",
    "publishedAt": "2024-12-10",
    "comments": 0,
    "excerpt": "Hiç düşündünüz mü, kitaplar olmasaydı dünya nasıl bir yer olurdu? Hayal etmesi bile zor! Bilgi, kültür, bilim, sanat… İnsanlığın birikimi belki de tamamen kaybo...",
    "image": "2024/12/Ya-kitaplar-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Kitaplar Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-empati-olmasaydi",
    "title": "Ya Empati Olmasaydı?",
    "category": "gunluk-yasam",
    "author": "recep",
    "publishedAt": "2024-12-23",
    "comments": 0,
    "excerpt": "Hiç durup düşününüz mü, insanlar birbirlerini anlamasaydı, dünya nasıl bir yer olurdu? Trafikte birisi yolunuzu kesip özür dilemek yerine sadece omuz silkip yür...",
    "image": "2024/12/empati-olmasaydi-1.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Empati Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-ruzgarlar-olmasaydi",
    "title": "Ya Rüzgarlar Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "recep",
    "publishedAt": "2025-01-06",
    "comments": 1,
    "excerpt": "Doğada her şey bir dengede çalışıyor. Peki, bu dengenin önemli bir parçası olan rüzgarlar bir anda ortadan kaybolsaydı ne olurdu? Gökyüzü sessiz, denizler sakin...",
    "image": "2025/01/ya-ruzgarlar-olmasaydi.jpg",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Rüzgarlar Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-sinekler-olmasaydi",
    "title": "Ya Sinekler Olmasaydı?",
    "category": "canlilar-ve-ekosistem",
    "author": "recep",
    "publishedAt": "2025-01-27",
    "comments": 2,
    "excerpt": "Bir yaz akşamında, açık bir pencerenin önünde oturuyorsunuz. Havanın tatlı bir esintisi içeri doluyor ve o anın tadını çıkarıyorsunuz. Ama işte tam o anda, ince...",
    "image": "2025/01/ya-sinekler-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "sinekler olmasaydı?",
      "sinekler",
      "sinek"
    ],
    "seo": {
      "title": "Ya Sinekler Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-sayilar-olmasaydi",
    "title": "Ya Sayılar Olmasaydı?",
    "category": "bilim-ve-teknoloji",
    "author": "recep",
    "publishedAt": "2025-02-05",
    "comments": 0,
    "excerpt": "Bir sabah uyandığınızı ve dünyada artık hiç sayının olmadığını fark ettiğinizi düşünün. Saate bakıyorsunuz ama ortada rakam yok. Markete gidiyorsunuz ama fiyatl...",
    "image": "2025/02/sayilar-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Sayılar olmasaydı",
      "sayılar",
      "Sayılar olmasa"
    ],
    "seo": {
      "title": "Ya Sayılar Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-kristof-kolomb-olmasaydi",
    "title": "Ya Kristof Kolomb Olmasaydı?",
    "category": "tarih-ve-medeniyet",
    "author": "recep",
    "publishedAt": "2025-02-11",
    "comments": 9,
    "excerpt": "Tarih sahnesine büyük harflerle adını yazdıran isimlerden biri olan Kristof Kolomb, 1492’de Atlantik Okyanusu’nu aşarak Amerika’yı keşfetmesiyle bilinir. Peki y...",
    "image": "2025/02/kristof-kolomb.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Kristof Kolomb"
    ],
    "seo": {
      "title": "Ya Kristof Kolomb Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-google-olmasaydi",
    "title": "Ya Google Olmasaydı?",
    "category": "bilim-ve-teknoloji",
    "author": "recep",
    "publishedAt": "2025-02-18",
    "comments": 6,
    "excerpt": "Sabah uyandınız, kahvenizi aldınız ve bir şey hakkında hızlıca bilgi edinmek istediniz. Ne yapardınız? Muhtemelen Google’a girip birkaç kelime yazar ve saniyele...",
    "image": "2025/02/ya-google-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Google Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-petrol-olmasaydi",
    "title": "Ya Petrol Olmasaydı?",
    "category": "gunluk-yasam",
    "author": "recep",
    "publishedAt": "2025-03-01",
    "comments": 4,
    "excerpt": "Günlük hayatımızda neredeyse her şeyin işleyişinde görünmez bir kahraman var: petrol. Ama ya bir gün, petrolün hiç var olmamış olduğunu düşünsek? Bu hayali sena...",
    "image": "2025/02/petrol-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Petrol Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 5
  },
  {
    "slug": "ya-daglar-olmasaydi",
    "title": "Ya Dağlar Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "recep",
    "publishedAt": "2025-03-08",
    "comments": 8,
    "excerpt": "Dağlar Sadece Manzara mı?...",
    "image": "2025/03/ya-daglar-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Dağlar Olmasaydı?",
      "description": "Dağlar olmasaydı dünya nasıl değişirdi? İklim, su kaynakları, ekosistemler ve insan yaşamı üzerindeki etkilerini keşfedin!",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-kemiklerimiz-olmasaydi",
    "title": "Ya Kemiklerimiz Olmasaydı?",
    "category": "canlilar-ve-ekosistem",
    "author": "recep",
    "publishedAt": "2025-03-13",
    "comments": 0,
    "excerpt": "Kemikler… Vücudumuzun çatısını oluşturan, bizi dimdik ayakta tutan, hareket etmemizi sağlayan ve iç organlarımızı koruyan harika yapılar. Peki, hiç düşündünüz m...",
    "image": "2025/03/ya-kemikler-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Kemiklerimiz Olmasaydı?",
      "description": "Kemiklerimiz olmasaydı ne olurdu? İnsan vücudu nasıl etkilenirdi? İskelet sistemi olmadan hayat mümkün mü? Bu soruların cevabını keşfet!",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-baliklar-olmasaydi",
    "title": "Ya Balıklar Olmasaydı?",
    "category": "canlilar-ve-ekosistem",
    "author": "recep",
    "publishedAt": "2025-03-13",
    "comments": 1,
    "excerpt": "Balıklar... Denizlerin, göllerin, nehirlerin sessiz sakinleri. Kimimiz onları sadece bir tabakta görmeye alışkınız, kimimiz ise dalış yaparken rengârenk sürüler...",
    "image": "2025/03/ya-baliklar-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Balıklar Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-gozler-olmasaydi",
    "title": "Ya Gözler Olmasaydı?",
    "category": "fantastik",
    "author": "recep",
    "publishedAt": "2025-03-22",
    "comments": 4,
    "excerpt": "Gözlerimizi açtığımız anda dünyayı milyonlarca renk, şekil ve hareketle algılıyoruz. Gün doğumunun büyüleyici turuncusunu, okyanusun sonsuz maviliğini ya da bir...",
    "image": "2025/03/gozler-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "gözler olmasaydı",
      "gözler",
      "gözlerimiz",
      "gözlerimiz olmasyadı"
    ],
    "seo": {
      "title": "Ya Gözler Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-leonardo-da-vinci-olmasaydi",
    "title": "Ya Leonardo Da Vinci Olmasaydı?",
    "category": "kultur-ve-sanat",
    "author": "recep",
    "publishedAt": "2025-03-29",
    "comments": 3,
    "excerpt": "Tarih boyunca insanlık, bilim, sanat ve mühendislik alanlarında büyük dehalar yetiştirdi. Ancak Leonardo da Vinci kadar geniş bir etki alanına sahip çok az kişi...",
    "image": "2025/03/leonardo-da-vinci.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Leonardo Da Vinci Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-denizler-olmasaydi",
    "title": "Ya Denizler Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "selman",
    "publishedAt": "2025-04-06",
    "comments": 5,
    "excerpt": "Denizler, dünya ekosisteminin en önemli parçalarından biridir. Eğer denizler olmasaydı, gezegenimizdeki yaşam tamamen farklı olurdu. Sadece binlerce balık türü ...",
    "image": "2025/03/ya-denizler-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Denizler Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-cumhuriyet-olmasaydi",
    "title": "Ya Cumhuriyet Olmasaydı?",
    "category": "tarih-ve-medeniyet",
    "author": "recep",
    "publishedAt": "2025-04-12",
    "comments": 8,
    "excerpt": "Düşünmesi bile zor değil mi? Bugün sahip olduğumuz birçok hakkın, özgürlüğün ve hatta yaşam biçiminin temelinde cumhuriyet yatıyor. Peki ya bir sabah uyansaydık...",
    "image": "2025/04/tbmm.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Cumhuriyet Olmasaydı?",
      "description": "Cumhuriyet olmasaydı Türkiye nasıl bir ülke olurdu? Demokrasi, özgürlük ve halkın sesi olmadan hayat nasıl şekillenir?",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-yilanlar-olmasaydi",
    "title": "Yılanlar Yok Olsaydı Ne Olurdu?",
    "category": "canlilar-ve-ekosistem",
    "author": "recep",
    "publishedAt": "2025-04-19",
    "comments": 7,
    "excerpt": "Yılanlar! Birçoğumuza Türk filmlerinden kalma korkularla tanıdık gelse de, doğanın en etkileyici ve hayati canlılarından biridir. Sürünerek ilerlemeleri, sessiz...",
    "image": "2025/04/yilan-olmasaydi.jpg",
    "hero": false,
    "homepage": false,
    "tags": [
      "Yılan",
      "Yılanlar"
    ],
    "seo": {
      "title": "Yılanlar Yok Olsaydı Ne Olurdu?",
      "description": "Yılanların doğadaki gizemli ve hayati rolünü hiç merak ettiniz mi? Onlar olmasaydı dünyamız nasıl etkilenirdi? Cevaplar sizi çok şaşırtacak!",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-elektrikler-olmasaydi",
    "title": "Ya Elektrikler Olmasaydı?",
    "category": "bilim-ve-teknoloji",
    "author": "recep",
    "publishedAt": "2025-04-25",
    "comments": 1,
    "excerpt": "Bir sabah uyanıyorsun, lambaya basıyorsun ama ışık yok. Telefonun şarj olmamış. Buzdolabındaki süt bozulmuş. İnternete giremiyorsun. Elektrikler gitmiş değil, h...",
    "image": "2025/04/elektrikler-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "elektrik"
    ],
    "seo": {
      "title": "Ya Elektrikler Olmasaydı?",
      "description": "Telefonunuz sessiz, internet yok... Modern dünyanın fişini tamamen çektiğimizde ilk 24 saatimiz nasıl geçerdi? Hadi senaryoyu keşfedin.",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-soyadi-olmasaydi",
    "title": "Ya Soyadı Olmasaydı?",
    "category": "gunluk-yasam",
    "author": "recep",
    "publishedAt": "2025-05-04",
    "comments": 1,
    "excerpt": "Düşünsene, okulda \"Ahmet\" diye sesleniyor öğretmen ve beş kişi birden \"Efendim hocam?\" diyor. Postacı kapıyı çalıyor ama kime mektup getirdiğini bilmiyor. Nüfus...",
    "image": "2025/05/soyadi-tr.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Soyadı Olmasaydı?",
      "description": "Hiç düşündünüz mü, ya soyadımız olmasaydı? Kimlikler, miras ve sosyal yapı nasıl değişirdi? Soyadı Kanunu'nun ardındaki gerçekleri ve alternatifi keşfedin.",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-goc-olmasaydi",
    "title": "Ya Göç Olmasaydı?",
    "category": "tarih-ve-medeniyet",
    "author": "recep",
    "publishedAt": "2025-05-12",
    "comments": 1,
    "excerpt": "Hayal edelim: İnsanlık, binlerce yıl boyunca olduğu yerde kalsaydı. Ne Afrika’dan çıkardık, ne de başka kıtalara yayılırdık. Peki, dünya bugün nasıl bir yer olu...",
    "image": "2025/05/goc.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Göç Olmasaydı?",
      "description": "Bugün yaşadığın şehir, konuştuğun dil, yediğin yemek… Hepsi bir yolculuğun sonucu olabilir. Göç olmasaydı, sen kim olurdun?",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-plastik-olmasaydi",
    "title": "Ya Plastik Olmasaydı?",
    "category": "gunluk-yasam",
    "author": "recep",
    "publishedAt": "2025-05-19",
    "comments": 3,
    "excerpt": "Sabah uyanıyorsun. Diş fırçanı almak için lavaboya uzanıyorsun ama... fırça yok. Daha doğrusu, o alışık olduğun plastik fırça hiç üretilmemiş. Diş macunu da ort...",
    "image": "2025/05/ya-plastik-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Plastik Olmasaydı?",
      "description": "Doğayı kirletiyor diye kızıyoruz… Ama bir gün ansızın yok olsaydı, dünya darmadağın olurdu. Plastiğin yokluğunu hiç böyle düşünmediniz!",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-altin-olmasaydi",
    "title": "Ya Altın Olmasaydı?",
    "category": "tarih-ve-medeniyet",
    "author": "recep",
    "publishedAt": "2025-05-27",
    "comments": 4,
    "excerpt": "Hiç düşündünüz mü, dünyada hiç altın olmasaydı ne olurdu? Kolumuzdaki bilezikler, dişimizdeki dolgular, olimpiyat madalyaları hatta bazı bilgisayar parçaları… H...",
    "image": "2025/05/ya-altin-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Altın Olmasaydı?",
      "description": "Altın olmasaydı dünya neye benzerdi? Paranın, gücün ve gelişimin sembolü eksik bir geçmişi ve bugünü düşünmeye hazır mısınız?",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-kucuk-dilimiz-olmasaydi",
    "title": "Ya Küçük Dilimiz Olmasaydı?",
    "category": "canlilar-ve-ekosistem",
    "author": "recep",
    "publishedAt": "2025-06-04",
    "comments": 1,
    "excerpt": "Hiç aynada ağzınızı kocaman açıp da o dilin arkasında sarkan minik, pembe “şey”i fark ettiniz mi? İşte o küçük ama etkili organın adı: küçük dil (uvula).Çoğu za...",
    "image": "2025/06/kucuk-dilimiz.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Küçük Dilimiz Olmasaydı?",
      "description": "Küçük dil olmasaydı ne olurdu? Konuşamaz mıydık, nefes alamaz mıydık? İşte 3 şaşırtıcı sonuç, yazıyı okuyunca çok şaşıracaksınız!",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-tuz-olmasaydi",
    "title": "Ya Tuz Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "recep",
    "publishedAt": "2025-06-24",
    "comments": 0,
    "excerpt": "Hayat bazen öyle sıradan şeylerle örülür ki, onların ne kadar önemli olduğunu ancak eksildiklerinde fark ederiz. Mesela tuz. Mutfakta elimizi uzattığımızda hep ...",
    "image": "2025/06/ya-tuz-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Tuz Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 5
  },
  {
    "slug": "ya-kalori-olmasaydi",
    "title": "Ya Kalori Olmasaydı?",
    "category": "bilim-ve-teknoloji",
    "author": "recep",
    "publishedAt": "2025-06-11",
    "comments": 0,
    "excerpt": "Hiç düşündünüz mü, hayatımızdan bir anda kalori kavramı silinse ne olurdu? Artık çikolatalı pastaya kaşla göz arasında bakmak yok, diyet listelerinin gizemli sa...",
    "image": "2025/06/ya-kalori-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Kalori Olmasaydı?",
      "description": "Kalori hiç olmasaydı hayatımız nasıl olurdu? Diyetler, tatlı krizleri ve enerji kavramı nasıl değişirdi?",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "akilli-telefonlar-olmasaydi",
    "title": "Akıllı Telefonlar Olmasaydı Hayatımız Nasıl Olurdu?",
    "category": "bilim-ve-teknoloji",
    "author": "recep",
    "publishedAt": "2025-06-17",
    "comments": 1,
    "excerpt": "Cebimizdeki Dünya...",
    "image": "2025/06/telefonlar-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Akıllı Telefonlar Olmasaydı Hayatımız Nasıl Olurdu?",
      "description": "Ya akıllı telefonlar hiç icat edilmeseydi? Cebimizdeki bu dünya olmadan daha mı mutlu olurduk? İletişim ve hayatın ritmi üzerine şaşırtıcı bir yazı.",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "tekerlek-olmasaydi-ne-olurdu",
    "title": "Tekerlek Olmasaydı Ne Olurdu?",
    "category": "bilim-ve-teknoloji",
    "author": "recep",
    "publishedAt": "2025-07-01",
    "comments": 0,
    "excerpt": "Hayatımızın o kadar içinde ki varlığını kanıksadığımız bir icat düşünün: Tekerlek. Peki, insanlık tarihini şekillendiren bu basit daire hiç olmasaydı ne olurdu?...",
    "image": "2025/07/tekerlek-icadi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Tekerlek Olmasaydı Ne Olurdu?",
      "description": "Tekerlek icat edilmeseydi dünya nasıl bir yer olurdu? Ulaşım durur, şehirler küçülür, sanayi doğmazdı. Hayatı kökten değiştirecek 7 çarpıcı sonucu keşfedin!",
      "focus_keyword": "Tekerlek"
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-matbaa-olmasaydi",
    "title": "Ya Matbaa Olmasaydı?",
    "category": "tarih-ve-medeniyet",
    "author": "recep",
    "publishedAt": "2025-07-09",
    "comments": 0,
    "excerpt": "Bir sabah gözlerini açıyorsun ve eline bir kitap alıyorsun… ama ortada kitap yok! Gazete, dergi, okul defteri? Hiçbiri yok. Raflar boş, kütüphaneler sessiz. Çün...",
    "image": "2025/07/matbaa.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Matbaa Olmasaydı?",
      "description": "Matbaa hiç icat edilmeseydi dünya nasıl bir yer olurdu? Bilginin yayılması, eğitim ve kültür nasıl etkilenirdi? Gelin birlikte keşfedelim!",
      "focus_keyword": "Matbaa Olmasaydı"
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-einstein-olmasaydi",
    "title": "Ya Einstein Olmasaydı?",
    "category": "bilim-ve-teknoloji",
    "author": "recep",
    "publishedAt": "2025-07-17",
    "comments": 1,
    "excerpt": "Dağınık saçları, şakacı bir şekilde dışarı çıkardığı dili ve zekasıyla bir popüler kültür ikonuna dönüşen o ismi düşünün: Albert Einstein. Zaman, mekan, yer çek...",
    "image": "2025/07/einstein-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Einstein",
      "Ya Olmasaydı",
      "Albert Einstein"
    ],
    "seo": {
      "title": "Ya Einstein Olmasaydı?",
      "description": "Ya Einstein olmasaydı? Telefonunuzdaki harita her gün 10 km sapardı. Sadece bu değil. Einstein'sız bir dünyanın şaşırtıcı gerçeklerini keşfedin.",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-ormanlar-tamamen-yok-olsaydi-iklim-nasil-degisirdi",
    "title": "Ya Ormanlar Tamamen Yok Olsaydı İklim Nasıl Değişirdi?",
    "category": "doga-ve-evren",
    "author": "recep",
    "publishedAt": "2025-07-20",
    "comments": 1,
    "excerpt": "Ormanlar, gezegenimizin yaşamının sürdürülebilirliği için vazgeçilmez bir role sahiptir. Bu devasa ekosistemler, iklim dengelerinin korunmasında kritik bir göre...",
    "image": "2025/07/ormanlar-hic-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Ormanlar Tamamen Yok Olsaydı İklim Nasıl Değişirdi?",
      "description": "Ya ormanlar tamamen yok olsaydı iklim nasıl değişirdi? Artan sıcaklıklardan kontrolsüz sellere, dünyamızı bekleyen senaryoları keşfedin.",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-venus-olmasaydi",
    "title": "Ya Venüs Olmasaydı?",
    "category": "doga-ve-evren",
    "author": "recep",
    "publishedAt": "2025-07-28",
    "comments": 0,
    "excerpt": "Gökyüzüne hiç dikkatlice baktınız mı? Özellikle sabah çok erken ya da gün batımına yakın saatlerde? Hani güneşin hemen yakınında, ışıltılı bir yıldız gibi parla...",
    "image": "2025/07/venus-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Venüs Olmasaydı?",
      "description": "Venüs olmasaydı gökyüzü neye benzerdi? Güneş Sistemi’nin dengesi, mitolojimiz, hatta aşk anlayışımız nasıl etkilenirdi? Merak ediyorsanız hemen keşfedin!",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-tirnaklarimiz-olmasaydi",
    "title": "Ya Tırnaklarımız Olmasaydı?",
    "category": "gunluk-yasam",
    "author": "recep",
    "publishedAt": "2025-08-04",
    "comments": 0,
    "excerpt": "Düşünmesi bile garip, değil mi? Elinize baktınız ve… tırnak yok! O minik ama güçlü parça bir anda ortadan kaybolmuş. Oje sürmek bir yana, bir paket bile açamıyo...",
    "image": "2025/08/tirnak-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Tırnaklarımız Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-adrenalin-olmasaydi",
    "title": "Ya Adrenalin Olmasaydı?",
    "category": "bilim-ve-teknoloji",
    "author": "recep",
    "publishedAt": "2025-08-14",
    "comments": 0,
    "excerpt": "Düşünün bir sabah uyandınız ve vücudunuz artık adrenalin hormonu üretmiyor. İlk fark edeceğiniz şey sadece biraz yorgunluk veya halsizlik değil; hayatın heyecan...",
    "image": "2025/08/ya-adrenalin-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Adrenalin Olmasaydı?",
      "description": "Ya adrenalin olmasaydı? Hayatın heyecanı, riskler ve unutulmaz anılar nasıl değişirdi? Bu yazıda adrenalinsiz bir dünyayı keşfedin ve vücudunuzun sürpriz tepkilerini öğrenin!",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "rastgel-nedir-yapay-zeka-destekli-balikcilik-platformu",
    "title": "Rastgel Nedir? Yapay Zeka Destekli Balıkçılık Platformu",
    "category": "bilim-ve-teknoloji",
    "author": "recep",
    "publishedAt": "2025-08-14",
    "comments": 1,
    "excerpt": "Rastgel, Türkiye merkezli çevrim içi bir balıkçılık platformudur. Kullanıcılar, tuttukları balıkların fotoğraflarını yükleyerek balığın adını, cinsini, yenilebi...",
    "image": "2025/08/rastgel-nedir.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Rastgel",
      "Rastgel nedir",
      "balıkçılık",
      "Yapay zeka"
    ],
    "seo": {
      "title": "Rastgel Nedir? Yapay Zeka Destekli Balıkçılık Platformu",
      "description": "Rastgel, yapay zeka destekli balıkçılık platformudur. Balıkların adını, cinsini, yenilebilirliğini ve kısa tariflerini öğrenip puan kazanabilirsiniz.",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-cam-olmasaydi",
    "title": "Ya Cam Olmasaydı?",
    "category": "fantastik",
    "author": "recep",
    "publishedAt": "2025-08-29",
    "comments": 0,
    "excerpt": "Bir sabah uyandınız, pencerenizden dışarı baktınız… ama dışarısı yok. Çünkü pencereyi kaplayan şey cam değil, opak bir yüzey. Güneş ışığı içeri giremiyor, gökyü...",
    "image": "2025/08/cam-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Cam Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 2
  },
  {
    "slug": "ya-cicekler-olmasaydi",
    "title": "Ya Çiçekler Olmasaydı?",
    "category": "canlilar-ve-ekosistem",
    "author": "recep",
    "publishedAt": "2025-09-10",
    "comments": 0,
    "excerpt": "Bir sabah uyandığınızı ve dünyadaki tüm çiçeklerin bir anda kaybolduğunu hayal edin. Bahçeler, parklar, dağ yamaçları, hatta pencere önünüzdeki saksı… Hepsi bom...",
    "image": "2025/09/cicekler-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Çiçekler Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-kaslar-olmasaydi",
    "title": "Ya Kaslar Olmasaydı?",
    "category": "canlilar-ve-ekosistem",
    "author": "recep",
    "publishedAt": "2025-09-16",
    "comments": 0,
    "excerpt": "Sabah uyanıyorsunuz, yatağınızdan kalkmak için doğrulmak istiyorsunuz… ama olmuyor. Elinizi kaldırmak, gözlerinizi açmak, hatta gülümsemek bile mümkün değil....",
    "image": "2025/09/kaslar-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Kaslar",
      "Biyoloji",
      "Vücut anatomisi"
    ],
    "seo": {
      "title": "Ya Kaslar Olmasaydı?",
      "description": "Kaslar olmasaydı yaşam mümkün müydü? Yürümek, gülümsemek ve nefes almak bile imkânsız olurdu. Kasların hayati rolünü keşfedin.",
      "focus_keyword": ""
    },
    "readMinutes": 5
  },
  {
    "slug": "ya-spor-olmasaydi",
    "title": "Ya Spor Olmasaydı?",
    "category": "canlilar-ve-ekosistem",
    "author": "recep",
    "publishedAt": "2025-10-08",
    "comments": 1,
    "excerpt": "Diyelim ki bir sabah uyandık ve artık dünyada “spor” diye bir şey yok. Hiç kimse koşmuyor, top peşinde koşmuyor, yüzmüyor, ağırlık kaldırmıyor. Tribünlerde teza...",
    "image": "2025/10/ya-spor-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Spor Olmasaydı?",
      "description": "Spor olmasaydı dünya nasıl olurdu? Sağlığımızdan mutluluğumuza kadar her şey nasıl etkilenirdi? Sporun hayatımızdaki görünmez gücünü keşfedin!",
      "focus_keyword": ""
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-kirpikler-olmasaydi",
    "title": "Ya Kirpikler Olmasaydı?",
    "category": "gunluk-yasam",
    "author": "recep",
    "publishedAt": "2025-10-29",
    "comments": 1,
    "excerpt": "Şimdi bir anlığına durun ve gözlerinize, daha doğrusu göz kapaklarınızın ucundaki o minik tüylere odaklanın: Kirpikler....",
    "image": "2025/10/ya-kirpikler-olmasaydi.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Kirpikler Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 5
  },
  {
    "slug": "ya-psikoloji-olmasaydi",
    "title": "Ya Psikoloji Olmasaydı?",
    "category": "bilim-ve-teknoloji",
    "author": "recep",
    "publishedAt": "2025-12-05",
    "comments": 1,
    "excerpt": "İnsan zihninin nasıl çalıştığını hiç merak ettin mi? Ya da neden bazen aynı olaylara bambaşka tepkiler verdiğimizi? Belki de en küçük bir sözün neden gün boyu a...",
    "image": "2025/12/ya-psikoloji-olmasa.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Psikoloji Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 4
  },
  {
    "slug": "ya-griffith-olmasaydi",
    "title": "Ya Griffith Olmasaydı?",
    "category": "kultur-ve-sanat",
    "author": "recep",
    "publishedAt": "2026-02-04",
    "comments": 0,
    "excerpt": "Sinema tarihinin en etkili ve tartışmalı isimlerinden biri olan D.W.Griffith (David Wark Griffith), \"sinemanın babası\" olarak da bilinir. Griffith; sinemayı bas...",
    "image": "2026/02/ya-griffith-olmasaydii-1.webp",
    "hero": false,
    "homepage": false,
    "tags": [
      "Ya Olmasaydı"
    ],
    "seo": {
      "title": "Ya Griffith Olmasaydı?",
      "description": "",
      "focus_keyword": "Griffth"
    },
    "readMinutes": 3
  },
  {
    "slug": "ya-antibiyotik-olmasaydi",
    "title": "Ya Antibiyotik Olmasaydı?",
    "category": "bilim-ve-teknoloji",
    "author": "recep",
    "publishedAt": "2026-03-29",
    "comments": 0,
    "excerpt": "Bir sabah uyandınız ve boğazınızda hafif bir batma hissi var... Aynaya baktınız, bademcikleriniz hafifçe şişmiş ve yutkunmakta zorlanıyorsunuz. Şu an olsa sadec...",
    "image": "2026/03/antibiyotikler-olmasaydi-1.webp",
    "hero": true,
    "homepage": false,
    "tags": [
      "Alternatif Tarih",
      "ya antibiyotik olmasaydı",
      "antibiyotik icat edilmeden önce",
      "antibiyotiğin etkileri",
      "antibiyotik öncesi dönem",
      "antibiyotik direnci"
    ],
    "seo": {
      "title": "Ya Antibiyotik Olmasaydı?",
      "description": "",
      "focus_keyword": ""
    },
    "readMinutes": 6
  },
  {
    "slug": "ya-michelangelo-olmasaydi",
    "title": "Ya Michelangelo Olmasaydı?",
    "category": "kultur-ve-sanat",
    "author": "recep",
    "publishedAt": "2026-04-18",
    "comments": 0,
    "excerpt": "Bir sabah uyandınız ve güneşin altın rengi yansıması eşliğinde Roma'da, Vatikan sokaklarını, o şanını dünyaya duyurmuş sokakları adımlıyorsunuz....",
    "image": "2026/03/ya-michelangelo-olmasaydi-1.webp",
    "hero": true,
    "homepage": false,
    "tags": [
      "ya michelangelo olmasaydı",
      "davut heykeli",
      "sistina şapeli"
    ],
    "seo": {
      "title": "Ya Michelangelo Olmasaydı?",
      "description": "Rönesans'ın dâhisi Michelangelo diyarına yolculuk: O hiç yaşamasaydı dünya nasıl olurdu? Sistina Şapeli ve Davut heykeli yokluğunda sanattaki sarsıntıları keşfedin.",
      "focus_keyword": "ya michelangelo olmasaydı"
    },
    "readMinutes": 11
  }
];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}

export function getPostsByCategory(slug: string) {
  return POSTS.filter((p) => p.category === slug).sort(byDate);
}

export function getPostsByAuthor(slug: string) {
  return POSTS.filter((p) => p.author === slug).sort(byDate);
}

export function homepagePosts() {
  return POSTS.filter((p) => p.homepage).sort(byDate);
}

export function heroPosts() {
  const heroes = POSTS.filter((p) => p.hero).sort(byDate);
  if (heroes.length > 0) return heroes;
  return [...POSTS].sort(byDate).slice(0, 8);
}

export function latestPosts(n = 5) {
  return [...POSTS].sort(byDate).slice(0, n);
}

export function featuredPosts() {
  return [...POSTS].sort(byDate).slice(0, 4);
}

export function editorPicks() {
  return [...POSTS].sort(byDate).slice(4, 7);
}

export function likedPosts() {
  return [...POSTS].sort(byDate).slice(7, 10);
}

export function relatedPosts(post: Post, n = 3) {
  return POSTS.filter(
    (p) => p.slug !== post.slug && p.category === post.category,
  )
    .sort(byDate)
    .slice(0, n);
}

export function searchPosts(q: string) {
  const s = q.trim().toLocaleLowerCase("tr");
  if (!s) return [];
  return POSTS.filter((p) => {
    const cat = CATEGORIES.find((c) => c.slug === p.category)?.name ?? "";
    const author = AUTHORS[p.author]?.name ?? "";
    const blob = `${p.title} ${p.excerpt} ${cat} ${author} ${p.tags.join(" ")}`.toLocaleLowerCase("tr");
    return blob.includes(s);
  });
}

function byDate(a: Post, b: Post) {
  return b.publishedAt.localeCompare(a.publishedAt);
}

export function readTime(post: Post) {
  if (post.readMinutes) return post.readMinutes;
  if (typeof post.content === "string") {
    const text = post.content.replace(/<[^>]*>/g, " ");
    const words = text.split(/\s+/).filter(Boolean).length;
    return Math.max(2, Math.round(words / 180));
  }
  const words = (Array.isArray(post.content) ? post.content : [])
    .map((b) => b.text)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(2, Math.round(words / 180));
}

export function formatRelativeTr(iso: string, now = new Date()) {
  const then = new Date(iso + "T12:00:00");
  const diff = now.getTime() - then.getTime();
  const days = Math.max(0, Math.floor(diff / 86400000));
  if (days < 1) return "Bugün";
  if (days < 7) return `${days} gün Önce`;
  const months = Math.floor(days / 30);
  if (months < 1) return `${Math.floor(days / 7)} hf Önce`;
  if (months < 12) return `${months} ay Önce`;
  const years = Math.floor(months / 12);
  return `${years} yıl Önce`;
}
