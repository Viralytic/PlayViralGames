import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = { title: "KVKK Aydınlatma Metni" };

export default function KvkkPage() {
  return (
    <LegalPage title="KVKK Aydınlatma Metni">
      <p>
        6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) uyarınca, veri sorumlusu
        sıfatıyla {LEGAL.controller} (&quot;Play Viral Games&quot;) olarak kişisel verilerinizi
        aşağıda açıklanan kapsamda işlemekteyiz.
      </p>

      <h2>İşlenen kişisel veriler</h2>
      <p>
        Bekleme listesine kaydolurken paylaştığınız e-posta adresiniz ile kayıt tarihi ve teknik
        güvenlik kayıtları.
      </p>

      <h2>İşleme amacı</h2>
      <p>
        Play Viral Games yayına girdiğinde size tek seferlik bir bilgilendirme e-postası göndermek
        ve kötüye kullanımı önlemek.
      </p>

      <h2>Hukuki sebep ve toplama yöntemi</h2>
      <p>
        Verileriniz, internet sitemizdeki form aracılığıyla elektronik ortamda, KVKK m.5/1 uyarınca
        açık rızanıza dayanılarak toplanır.
      </p>

      <h2>Aktarım</h2>
      <p>
        Verileriniz yalnızca barındırma, veritabanı ve e-posta gönderimi hizmeti aldığımız
        tedarikçilerle, bu hizmetlerin sunulması amacıyla sınırlı olarak paylaşılır. Bu
        tedarikçilerin sunucuları yurt dışında bulunabilir.
      </p>

      <h2>Saklama süresi</h2>
      <p>
        Verileriniz lansman bilgilendirmesi gönderildikten sonra ya da talep etmeniz halinde
        derhal silinir.
      </p>

      <h2>Haklarınız</h2>
      <p>KVKK m.11 kapsamında; verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya silinmesini isteme ve itiraz etme haklarına sahipsiniz. Taleplerinizi <a href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</a> adresine iletebilirsiniz.</p>

      <p className="pt-4 text-sm text-text-subtle">
        {LEGAL.controller} · {LEGAL.address}
      </p>
    </LegalPage>
  );
}
