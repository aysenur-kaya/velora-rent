import Link from "next/link";
import { Car, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-carbon-200 border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center border border-primary/30">
                <Car className="text-primary w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Velora <span className="text-primary">Rent</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium araç kiralama deneyimi ile tanışın. Geniş Renault Clio filomuzla Türkiye&apos;nin her yerinde güvenli ve konforlu yolculuklar sizi bekliyor.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">
                Instagram
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">
                Twitter
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">
                Facebook
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Hızlı Bağlantılar</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors text-sm">Ana Sayfa</Link></li>
              <li><Link href="/filomuz" className="text-gray-400 hover:text-white transition-colors text-sm">Filomuz</Link></li>
              <li><Link href="/hakkimizda" className="text-gray-400 hover:text-white transition-colors text-sm">Hakkımızda</Link></li>
              <li><Link href="/blog" className="text-gray-400 hover:text-white transition-colors text-sm">Blog</Link></li>
              <li><Link href="/iletisim" className="text-gray-400 hover:text-white transition-colors text-sm">İletişim</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6">Hizmetlerimiz</h4>
            <ul className="space-y-3">
              <li><Link href="/filomuz" className="text-gray-400 hover:text-white transition-colors text-sm">Günlük Kiralama</Link></li>
              <li><Link href="/filomuz" className="text-gray-400 hover:text-white transition-colors text-sm">Aylık Kiralama</Link></li>
              <li><Link href="/filomuz" className="text-gray-400 hover:text-white transition-colors text-sm">Kurumsal Kiralama</Link></li>
              <li><Link href="/filomuz" className="text-gray-400 hover:text-white transition-colors text-sm">Havaalanı Transfer</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6">İletişim</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-400 text-sm">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Levent, Büyükdere Cd. No:195, 34394 Şişli/İstanbul</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400 text-sm">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+90 (212) 555 00 00</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400 text-sm">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>info@velorarent.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Velora Rent. Tüm hakları saklıdır.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Gizlilik Politikası</Link>
            <Link href="#" className="hover:text-white transition-colors">Kullanım Koşulları</Link>
            <Link href="#" className="hover:text-white transition-colors">Çerez Politikası</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
