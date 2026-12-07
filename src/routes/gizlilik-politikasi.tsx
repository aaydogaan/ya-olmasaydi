import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SITE } from "@/data/site";

const UPDATED = "8 Aralık 2026";
const DESCRIPTION =
  "yaolmasaydi.com gizlilik politikası: hangi bilgilerin işlendiği, çerezler, üçüncü taraf hizmetler ve KVKK kapsamındaki haklarınız.";

export const Route = createFileRoute("/gizlilik-politikasi")({
  head: () => ({
    meta: [
      { title: "Gizlilik Politikası | Ya Olmasaydı" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Gizlilik Politikası | Ya Olmasaydı" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://yaolmasaydi.com/gizlilik-politikasi" },
    ],
    links: [{ rel: "canonical", href: "https://yaolmasaydi.com/gizlilik-politikasi" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <SiteLayout>
      <PageHeader title="Gizlilik Politikası" kicker={`Son güncelleme: ${UPDATED}`} />
      <div className="site-wrap prose-yo max-w-3xl py-12">
        <p>
          Bu sayfa, yaolmasaydi.com'u ("Site") ziyaret ettiğinizde hangi bilgilerin işlendiğini ve bunların nasıl
          kullanıldığını anlatır. Kişisel verileriniz 6698 sayılı Kişisel Verilerin Korunması Kanunu'na ("KVKK") uygun
          olarak işlenir. Veri sorumlusu Ya Olmasaydı'dır; bize {SITE.email} adresinden ulaşabilirsiniz.
        </p>

        <h2>Hangi bilgileri işliyoruz?</h2>
        <h3>Bize kendiniz gönderdikleriniz</h3>
        <p>
          İletişim, Yazar Ol ve Senin Hayatın Nasıl Değişirdi? formlarını gönderdiğinizde adınız, e-posta adresiniz ve
          yazdıklarınız veritabanımıza kaydedilir. Bu bilgileri yalnızca size cevap vermek, başvurunuzu değerlendirmek ve
          izin verdiğiniz durumda hikâyenizi yayımlamak için kullanırız.
        </p>
        <p>
          Yazılara yorum bıraktığınızda adınız ve yorumunuz, onaylandıktan sonra sitede herkese açık görünür. E-posta
          adresi vermek isteğe bağlıdır ve hiçbir zaman yayımlanmaz.
        </p>
        <p>
          Bültene abone olursanız e-posta adresiniz yalnızca yeni yazıları duyurmak için kullanılır. Her e-postada
          bulunan bağlantıyla ya da bize yazarak istediğiniz zaman listeden çıkabilirsiniz.
        </p>
        <p>
          Spam'i önlemek için form gönderirken IP adresinizin kendisini değil, geri çevrilemeyen bir özetini saklarız.
          Bize ilettiğiniz bilgilerin silinmesini istediğiniz zaman {SITE.email} adresine yazabilirsiniz.
        </p>
        <h3>Otomatik olarak işlenenler</h3>
        <p>
          Siteyi açtığınızda tarayıcınız; IP adresi, tarayıcı türü, ziyaret edilen sayfa ve zaman gibi teknik bilgileri
          sunucuya iletir. Bu kayıtları sitenin çalışması, güvenliği ve hataların giderilmesi için kullanırız. Sitede
          reklam ya da ziyaretçi takibi yapan bir analiz aracı kullanmıyoruz.
        </p>

        <h2>Çerezler</h2>
        <p>
          Site, ziyaretçileri takip eden ya da reklam amaçlı çerez kullanmaz. Yalnızca yönetim paneline giriş yapan site
          yöneticileri için oturumu açık tutan zorunlu bir çerez vardır. Gece modunu seçerseniz bu tercih yalnızca
          kendi tarayıcınızda saklanır, bize gönderilmez. Yazıların içine eklenmiş YouTube, Spotify veya
          Mixcloud oynatıcıları, kendi hizmetlerinin kurallarına göre çerez kullanabilir.
        </p>

        <h2>Üçüncü taraf hizmetler</h2>
        <p>Site şu hizmetlerden yararlanır. Bu hizmetler, çalışabilmek için IP adresiniz gibi teknik bilgileri işleyebilir:</p>
        <ul>
          <li>Cloudflare: sitenin hızlı ve güvenli açılması (içerik dağıtımı ve saldırı koruması).</li>
          <li>Google Fonts: sitedeki yazı tiplerinin yüklenmesi.</li>
          <li>YouTube, Spotify, Mixcloud: bazı yazılardaki video ve ses oynatıcıları.</li>
        </ul>
        <p>
          Sosyal medya paylaşım düğmeleri yalnızca tıkladığınızda ilgili siteye (X, Facebook, Pinterest) geçmenizi sağlar;
          tıklamadığınız sürece bu sitelere bilgi gönderilmez.
        </p>

        <h2>Bilgilerin paylaşılması</h2>
        <p>
          Kişisel bilgilerinizi satmayız, kiralamayız ve izniniz olmadan üçüncü kişilerle paylaşmayız. Yasal bir
          zorunluluk olduğunda bilgiler yetkili kurumlarla paylaşılabilir.
        </p>

        <h2>Haklarınız</h2>
        <p>
          KVKK'nın 11. maddesi uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme, bilgi isteme, düzeltilmesini
          ya da silinmesini isteme ve işlemeye itiraz etme haklarına sahipsiniz. Bu haklarınızı kullanmak için{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a> adresine yazabilirsiniz.
        </p>

        <h2>Değişiklikler</h2>
        <p>
          Bu politikayı zaman zaman güncelleyebiliriz. Güncel hâli her zaman bu sayfadadır; son güncelleme tarihi sayfanın
          başında yazar.
        </p>
      </div>
    </SiteLayout>
  );
}
