"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Shield, Clock, ThumbsUp, Settings2, Star } from "lucide-react";
import { cars } from "@/data/cars";
import CarCard from "@/components/ui/CarCard";
import { useState } from "react";

export default function Home() {
  const featuredCars = cars.slice(0, 3);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Araç kiralamak için hangi belgeler gereklidir?",
      a: "Araç kiralayabilmek için geçerli bir sürücü belgesi (ehliyet), kimlik kartı veya pasaport ve adınıza düzenlenmiş bir kredi kartı gerekmektedir."
    },
    {
      q: "Günlük araç kiralama fiyatları nasıl belirlenir?",
      a: "Fiyatlar; aracın modeline, kiralama süresine, sezona ve seçilen ek hizmetlere (tam kapsamlı sigorta vb.) göre değişiklik gösterir. Erken rezervasyon her zaman daha avantajlıdır."
    },
    {
      q: "Renault Clio kiralama avantajları nelerdir?",
      a: "Renault Clio; düşük yakıt tüketimi, şehir içi kullanım kolaylığı, geniş iç hacmi ve modern teknolojik donanımlarıyla hem ekonomik hem de konforlu bir sürüş sunar."
    },
    {
      q: "Araç teslimatı nasıl yapılır?",
      a: "Araçlarımızı İstanbul Levent'teki merkez ofisimizden teslim alabileceğiniz gibi, ek ücret karşılığında İstanbul havalimanlarına veya adresinize teslimat seçeneğimiz de bulunmaktadır."
    },
    {
      q: "Kiralama süresi uzatılabilir mi?",
      a: "Evet, kiralama sürenizi uzatabilirsiniz. Bunun için kiralama bitiş tarihinden en az 24 saat önce müşteri hizmetlerimizle iletişime geçmeniz gerekmektedir."
    }
  ];

  const testimonials = [
    { name: "Ahmet Y.", comment: "Sıfır ayarında tertemiz bir Clio kiraladım. Personel çok ilgiliydi, araç teslimatı tam zamanında yapıldı. Kesinlikle tavsiye ederim.", rating: 5 },
    { name: "Selin K.", comment: "İş seyahatim için 3 günlük kiralama yaptım. Fiyat/performans olarak mükemmel bir deneyimdi. Hiçbir gizli ücret talep edilmedi.", rating: 5 },
    { name: "Caner T.", comment: "Araçlar düzenli bakımlı ve yeni model. Daha önce başka firmalarla yaşadığım sorunların hiçbirini yaşamadım. Güvenilir adres.", rating: 5 }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden -mt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=2070"
            alt="Premium Renault Clio"
            fill
            className="object-cover opacity-50 scale-105 transform hover:scale-100 transition-transform duration-[10s]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-background" />
          
          {/* Subtle blurred light effects */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] mix-blend-screen" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px] mix-blend-screen" />
        </div>

        <div className="container relative z-10 px-4 md:px-8 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-white/80 text-sm font-medium mb-6 backdrop-blur-md">
              Premium Mobility Experience
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
              Sınırları Aşan <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-dark">Konfor</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
              Özel donanımlı Renault Clio filomuzla, şehirde ve uzun yolda premium sürüş keyfini yaşayın. Güvenli, şeffaf ve kusursuz bir kiralama deneyimi sizi bekliyor.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link
                href="/filomuz"
                className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-medium transition-all duration-300 hover:shadow-[0_0_30px_rgba(239,68,68,0.4)] flex items-center justify-center group"
              >
                Araçları İncele
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/iletisim"
                className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 text-white rounded-xl font-medium backdrop-blur-md transition-all duration-300"
              >
                Rezervasyon Yap
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <span className="text-white/50 text-xs tracking-widest uppercase mb-2">Keşfet</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </section>

      {/* Featured Cars Section */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Öne Çıkan Araçlarımız</h2>
              <p className="text-gray-400 text-lg">Filomuzun en çok tercih edilen, yüksek donanımlı Renault Clio modelleri.</p>
            </div>
            <Link href="/filomuz" className="text-primary hover:text-white transition-colors flex items-center font-medium mt-6 md:mt-0 group">
              Tüm Filoyu Gör <ChevronRight className="ml-1 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car, index) => (
              <CarCard key={car.id} car={car} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-carbon-200 border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Neden Velora Rent?</h2>
            <p className="text-gray-400 text-lg">Müşteri memnuniyetini merkeze alan hizmet anlayışımızla, sıradan bir araç kiralama deneyiminin ötesine geçiyoruz.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "Güvenilir Hizmet", desc: "Tam kapsamlı kasko ve 7/24 yol yardım desteği ile güvendesiniz." },
              { icon: Settings2, title: "Bakımlı Araçlar", desc: "Tüm araçlarımız yetkili servis bakımlı ve dezenfekte edilmiş olarak teslim edilir." },
              { icon: ThumbsUp, title: "Uygun Fiyat", desc: "Gizli ücretler olmadan, bütçenize uygun şeffaf fiyatlandırma politikası." },
              { icon: Clock, title: "Hızlı Teslimat", desc: "Dakikalar içinde tamamlanan sözleşme ile anında yola çıkın." }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-carbon-100/50 p-8 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors group"
              >
                <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/10 group-hover:scale-110 transition-all">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Müşteri Yorumları</h2>
            <p className="text-gray-400 text-lg">Bizi tercih eden müşterilerimizin deneyimleri.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-8 relative"
              >
                <div className="flex text-yellow-500 mb-6">
                  {[...Array(item.rating)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-gray-300 text-lg mb-6 italic">&quot;{item.comment}&quot;</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white font-bold text-sm">
                    {item.name.charAt(0)}
                  </div>
                  <span className="ml-4 text-white font-medium">{item.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-carbon-200 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Sık Sorulan Sorular</h2>
            <p className="text-gray-400 text-lg">Araç kiralama sürecimiz hakkında merak ettikleriniz.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-card overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="text-lg font-medium text-white">{faq.q}</span>
                  <ChevronRight 
                    className={`w-5 h-5 text-primary transition-transform duration-300 ${openFaq === idx ? "rotate-90" : ""}`} 
                  />
                </button>
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                    openFaq === idx ? "max-h-40 pb-5 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-gray-400">{faq.a}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=2070')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Yola Çıkmaya Hazır mısınız?</h2>
            <p className="text-xl text-gray-300 mb-10">Hemen rezervasyonunuzu yapın, Velora Rent ayrıcalıklarıyla kusursuz bir yolculuğun tadını çıkarın.</p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link
                href="/iletisim"
                className="px-8 py-4 bg-primary hover:bg-primary-dark text-white text-center rounded-xl font-medium transition-all duration-300 shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:shadow-[0_0_40px_rgba(239,68,68,0.5)]"
              >
                Hızlı Rezervasyon
              </Link>
              <a
                href="https://wa.me/905550000000"
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] text-center rounded-xl font-medium border border-[#25D366]/30 transition-all duration-300 flex items-center justify-center"
              >
                WhatsApp Destek
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
