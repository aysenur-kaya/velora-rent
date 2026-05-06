import Image from "next/image";
import { Shield, Target, Users, Heart } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hakkımızda | Velora Rent",
  description: "Velora Rent'in kuruluş hikayesi, misyonu ve vizyonu. Türkiye'nin en güvenilir premium araç kiralama markası.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header Section */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Mobilitede <span className="text-primary">Yeni Bir Standart</span>
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            Velora Rent olarak amacımız sadece araç kiralamak değil, müşterilerimize güven, konfor ve şeffaflık üzerine inşa edilmiş premium bir mobilite deneyimi sunmaktır.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="relative h-[500px] rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(239,68,68,0.1)]">
            <Image
              src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=2073"
              alt="Velora Rent Ofis"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
          
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-white">Hikayemiz</h2>
            <div className="prose prose-invert prose-lg text-gray-400">
              <p>
                Geleneksel araç kiralama süreçlerindeki karmaşıklığı, gizli maliyetleri ve tutarsız hizmet kalitesini ortadan kaldırmak amacıyla yola çıktık. Velora Rent, sadelik ve kaliteye odaklanan bir vizyonla kuruldu.
              </p>
              <p>
                Filomuzu oluştururken stratejik bir karar alarak, sınıfının en iyi fiyat/performans ve yakıt ekonomisi sunan aracı olan <strong>Renault Clio</strong> modeline odaklandık. Bu tek tip filo stratejisi, operasyonel mükemmelliğimizi artırırken maliyet avantajlarımızı doğrudan müşterilerimize yansıtmamızı sağladı.
              </p>
              <p>
                Bugün, her biri en üst donanım paketine sahip, yetkili servis bakımlı ve düşük kilometreli araçlarımızla sektörde yeni bir standart belirliyoruz.
              </p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Değerlerimiz</h2>
            <p className="text-gray-400">Bizi biz yapan, iş yapış şeklimizi belirleyen temel ilkelerimiz.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "Şeffaflık", desc: "Gizli ücretler, son dakika sürprizleri yok. Ne görüyorsanız onu ödersiniz." },
              { icon: Target, title: "Mükemmellik", desc: "Araç temizliğinden müşteri hizmetlerine kadar her detayda en iyiyi hedefleriz." },
              { icon: Users, title: "İnsan Odaklılık", desc: "Süreçlerimizi değil, müşterilerimizin ihtiyaçlarını merkeze koyarız." },
              { icon: Heart, title: "Tutku", desc: "İşimizi severek yapıyor, otomobil tutkumuzu hizmetimize yansıtıyoruz." }
            ].map((val, i) => (
              <div key={i} className="bg-carbon-200/50 p-8 rounded-2xl border border-white/5 text-center hover:border-primary/30 transition-colors">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <val.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{val.title}</h3>
                <p className="text-gray-400">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-primary/20 to-carbon-100 rounded-3xl p-12 border border-primary/20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-noise opacity-10 mix-blend-overlay"></div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 relative z-10">Farkı Deneyimlemeye Hazır mısınız?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto relative z-10">
            Velora Rent ailesinin bir parçası olun ve premium araç kiralama ayrıcalığını yaşayın.
          </p>
          <a href="/filomuz" className="inline-block px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold text-lg transition-all shadow-[0_0_30px_rgba(239,68,68,0.4)] hover:scale-105 relative z-10">
            Hemen Araç Seçin
          </a>
        </div>

      </div>
    </div>
  );
}
