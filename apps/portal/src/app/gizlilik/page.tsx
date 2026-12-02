import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = { title: "Gizlilik Politikası" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Gizlilik Politikası">
      <p>
        Play Viral Games olarak gizliliğinize önem veriyoruz. Bu sayfa, sitemizi ziyaret ettiğinizde
        hangi bilgileri topladığımızı ve bunları nasıl kullandığımızı açıklar.
      </p>

      <h2>Topladığımız bilgiler</h2>
      <ul>
        <li>Bekleme listesine kaydolursanız e-posta adresiniz.</li>
        <li>
          Sitenin güvenli ve hızlı çalışması için barındırma sağlayıcımızın tuttuğu teknik kayıtlar
          (IP adresi, tarayıcı türü, istek zamanı).
        </li>
        <li>
          Siteyi geliştirmek için anonim ziyaret istatistikleri (görüntülenen sayfa, yönlendiren
          site, ülke, cihaz ve tarayıcı türü). Bu istatistikler Vercel Web Analytics ile toplanır;
          sizi kişisel olarak tanımlamaz ve sayfalar arasında takip etmez.
        </li>
      </ul>

      <h2>Çerezler</h2>
      <p>
        Bu site reklam veya takip amaçlı çerez kullanmamaktadır. Ziyaret istatistikleri çerez
        kullanılmadan toplanır.
      </p>

      <h2>Bilgilerin kullanımı</h2>
      <p>
        E-posta adresinizi yalnızca site yayına girdiğinde size haber vermek için kullanırız; üçüncü
        taraflara satmayız veya pazarlama amacıyla paylaşmayız.
      </p>

      <h2>Haklarınız</h2>
      <p>
        Kişisel verilerinize ilişkin haklarınız için <Link href="/kvkk">KVKK Aydınlatma Metni</Link>
        &apos;ni inceleyebilir, sorularınızı{" "}
        <a href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</a> adresine iletebilirsiniz.
      </p>
    </LegalPage>
  );
}
