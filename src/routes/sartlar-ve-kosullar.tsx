import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SITE } from "@/data/site";

const UPDATED = "8 Aralık 2026";
const DESCRIPTION =
  "yaolmasaydi.com kullanım koşulları: içeriklerin kurgu niteliği, telif hakları, gönderilen hikâyeler ve sorumluluk sınırları.";

export const Route = createFileRoute("/sartlar-ve-kosullar")({
  head: () => ({
    meta: [
      { title: "Şartlar ve Koşullar | Ya Olmasaydı" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Şartlar ve Koşullar | Ya Olmasaydı" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://yaolmasaydi.com/sartlar-ve-kosullar" },
    ],
    links: [{ rel: "canonical", href: "https://yaolmasaydi.com/sartlar-ve-kosullar" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <SiteLayout>
      <PageHeader title="Şartlar ve Koşullar" kicker={`Son güncelleme: ${UPDATED}`} />
      <div className="site-wrap prose-yo max-w-3xl py-12">
        <p>
          Bu koşullar yaolmasaydi.com ("Site") ziyaretçileri için geçerlidir. Siteyi kullanarak bu koşulları kabul etmiş
          olursunuz. Kabul etmiyorsanız lütfen siteyi kullanmayın.
        </p>

        <h2>İçeriklerin kurgu niteliği</h2>
        <p>
          Sitedeki "ya olmasaydı" yazıları, gerçek bilgilerden yola çıkan kurgu senaryolardır. Bir şeyin yokluğunda
          neler olabileceğine dair anlatılanlar hayal ürünüdür ve kesin bilimsel ya da tarihsel sonuç olarak
          okunmamalıdır. Bir bilgiyi alıntılamadan veya ona dayanarak karar vermeden önce kaynağından kontrol etmenizi
          öneririz.
        </p>

        <h2>Telif hakları</h2>
        <p>
          Sitedeki yazılar, görseller, logo ve tasarım Ya Olmasaydı'ya ya da ilgili hak sahiplerine aittir ve telif hakkı
          mevzuatıyla korunur. İçerikler yazılı izin alınmadan kopyalanamaz, çoğaltılamaz ve ticari amaçla kullanılamaz.
        </p>

        <h2>Gönderdiğiniz hikâyeler ve başvurular</h2>
        <p>
          <Link to="/senin-hayatin-nasil-degisirdi">Senin Hayatın Nasıl Değişirdi?</Link> veya{" "}
          <Link to="/yazar-ol">Yazar Ol</Link> sayfalarından bize gönderdiğiniz metinlerin size ait ve özgün olması
          gerekir. Gönderdiğiniz bir hikâyeyi yayımlamaya karar verirsek, yayımlamadan önce düzenleyebiliriz.
          Yayımlanan bir yazının kaldırılmasını istediğinizde {SITE.email} adresine yazmanız yeterli.
        </p>

        <h2>Yorumlar</h2>
        <p>
          Yorumlar yayımlanmadan önce okunur. Aşağıdaki kurallara uymayan, reklam ya da bağlantı yığını içeren yorumları
          yayımlamayabilir veya sonradan kaldırabiliriz. Yorumunuzun silinmesini istediğinizde {SITE.email} adresine
          yazabilirsiniz.
        </p>

        <h2>Kullanım kuralları</h2>
        <p>Siteyi kullanırken şunlardan kaçınmanızı bekliyoruz:</p>
        <ul>
          <li>Sitenin çalışmasını bozmaya, güvenliğini aşmaya ya da izinsiz erişmeye çalışmak.</li>
          <li>Siteden otomatik araçlarla toplu içerik çekip başka bir yerde yayımlamak.</li>
          <li>Bize yasa dışı, hakaret içeren ya da başkasına ait içerik göndermek.</li>
        </ul>

        <h2>Dış bağlantılar</h2>
        <p>
          Yazılarda başka sitelere bağlantılar bulunabilir. Bu sitelerin içeriğinden ve gizlilik uygulamalarından Ya
          Olmasaydı sorumlu değildir.
        </p>

        <h2>Sorumluluğun sınırı</h2>
        <p>
          Site "olduğu gibi" sunulur. İçeriklerin doğru ve güncel olması için özen gösteririz, ancak hatasız olduğunu
          garanti edemeyiz. Sitenin kullanımından doğabilecek doğrudan ya da dolaylı zararlardan Ya Olmasaydı sorumlu
          tutulamaz.
        </p>

        <h2>Kişisel veriler</h2>
        <p>
          Bilgilerinizin nasıl işlendiğini <Link to="/gizlilik-politikasi">Gizlilik Politikası</Link> sayfasında
          anlatıyoruz.
        </p>

        <h2>Uygulanacak hukuk</h2>
        <p>
          Bu koşullar Türkiye Cumhuriyeti kanunlarına tabidir. Doğabilecek anlaşmazlıklarda Türkiye mahkemeleri ve icra
          daireleri yetkilidir.
        </p>

        <h2>İletişim</h2>
        <p>
          Sorularınız için <a href={`mailto:${SITE.email}`}>{SITE.email}</a> adresine yazabilirsiniz.
        </p>
      </div>
    </SiteLayout>
  );
}
