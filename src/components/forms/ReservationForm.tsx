"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, User, Phone, Mail, MessageSquare } from "lucide-react";

interface ReservationFormProps {
  carName: string;
}

export default function ReservationForm({ carName }: ReservationFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="bg-carbon-200/80 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
      
      <h3 className="text-2xl font-bold text-white mb-6 relative z-10">Hemen Rezervasyon Yap</h3>
      
      {isSubmitted ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-green-500/20 border border-green-500/50 p-6 rounded-xl text-center relative z-10"
        >
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-green-500 text-2xl">✓</span>
          </div>
          <h4 className="text-xl font-bold text-white mb-2">Talebiniz Alındı</h4>
          <p className="text-green-200 text-sm">
            Rezervasyon talebiniz demo olarak oluşturulmuştur. Müşteri temsilcimiz en kısa sürede sizinle iletişime geçecektir.
          </p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          <div className="space-y-1">
            <label className="text-sm text-gray-400 pl-1">Seçilen Araç</label>
            <div className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white opacity-70 cursor-not-allowed">
              {carName}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                required 
                placeholder="Ad Soyad" 
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary focus:bg-white/10 transition-all placeholder:text-gray-500"
              />
            </div>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="tel" 
                required 
                placeholder="Telefon" 
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary focus:bg-white/10 transition-all placeholder:text-gray-500"
              />
            </div>
          </div>

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="email" 
              required 
              placeholder="E-posta Adresi" 
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary focus:bg-white/10 transition-all placeholder:text-gray-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="date" 
                required 
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary focus:bg-white/10 transition-all [color-scheme:dark]"
              />
            </div>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="date" 
                required 
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary focus:bg-white/10 transition-all [color-scheme:dark]"
              />
            </div>
          </div>

          <div className="relative">
            <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
            <textarea 
              rows={3} 
              placeholder="Ek talepleriniz..." 
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary focus:bg-white/10 transition-all placeholder:text-gray-500 resize-none"
            ></textarea>
          </div>

          <button 
            type="submit" 
            className="w-full py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold text-lg transition-all duration-300 shadow-[0_0_20px_rgba(239,68,68,0.2)] hover:shadow-[0_0_30px_rgba(239,68,68,0.4)] hover:-translate-y-1 mt-4"
          >
            Rezervasyon Talebi Oluştur
          </button>
        </form>
      )}
    </div>
  );
}
