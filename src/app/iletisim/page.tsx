"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-background pt-32 pb-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Bizimle <span className="text-primary">İletişime Geçin</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400"
          >
            Rezervasyon, soru ve önerileriniz için 7/24 yanınızdayız. Size en kısa sürede dönüş yapacağız.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info & Map */}
          <div className="space-y-12">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="bg-carbon-200/50 p-6 rounded-2xl border border-white/5 flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-lg shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-2">Merkez Ofis</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Levent, Büyükdere Cd. No:195<br />34394 Şişli/İstanbul
                  </p>
                </div>
              </div>
              
              <div className="bg-carbon-200/50 p-6 rounded-2xl border border-white/5 flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-lg shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-2">Telefon</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    +90 (212) 555 00 00<br />+90 (555) 000 00 00
                  </p>
                </div>
              </div>

              <div className="bg-carbon-200/50 p-6 rounded-2xl border border-white/5 flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-lg shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-2">E-posta</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    info@velorarent.com<br />destek@velorarent.com
                  </p>
                </div>
              </div>

              <div className="bg-carbon-200/50 p-6 rounded-2xl border border-white/5 flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-lg shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-2">Çalışma Saatleri</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Pzt - Cmt: 09:00 - 20:00<br />Pazar: 10:00 - 18:00
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder / Embed */}
            <div className="w-full h-80 bg-carbon-200 rounded-2xl border border-white/5 overflow-hidden relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.2045558961735!2d29.008985176587424!3d41.07548771597505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab6138d6df72b%3A0x6b87d6e6ab6e0881!2sKanyon%20Al%C4%B1%C5%9Fveri%C5%9F%20Merkezi!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(80%) grayscale(50%)" }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-carbon-100/40 backdrop-blur-xl p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl h-fit">
            <h2 className="text-2xl font-bold text-white mb-8 flex items-center">
              <MessageSquare className="w-6 h-6 mr-3 text-primary" />
              Bize Yazın
            </h2>

            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-500/10 border border-green-500/30 p-8 rounded-2xl text-center"
              >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-green-500 text-3xl">✓</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Mesajınız İletildi</h3>
                <p className="text-green-200">
                  Mesajınız başarıyla alınmıştır. İlgili departmanımız en kısa sürede sizinle iletişime geçecektir. Teşekkür ederiz.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2 pl-1">Ad Soyad</label>
                    <input 
                      type="text" 
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary focus:bg-white/10 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2 pl-1">Telefon</label>
                    <input 
                      type="tel" 
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary focus:bg-white/10 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 pl-1">E-posta</label>
                  <input 
                    type="email" 
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary focus:bg-white/10 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 pl-1">Konu</label>
                  <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary transition-all appearance-none">
                    <option className="bg-carbon-200 text-white">Rezervasyon Bilgisi</option>
                    <option className="bg-carbon-200 text-white">Fiyat Teklifi</option>
                    <option className="bg-carbon-200 text-white">Şikayet & Öneri</option>
                    <option className="bg-carbon-200 text-white">Diğer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 pl-1">Mesajınız</label>
                  <textarea 
                    rows={5} 
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary focus:bg-white/10 transition-all resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center hover:shadow-[0_0_20px_rgba(239,68,68,0.4)]"
                >
                  Mesajı Gönder
                  <Send className="w-5 h-5 ml-2" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
