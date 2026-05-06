"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cars } from "@/data/cars";
import CarCard from "@/components/ui/CarCard";
import { SlidersHorizontal } from "lucide-react";

export default function FleetPage() {
  const [filter, setFilter] = useState("Tümü");
  
  const filteredCars = filter === "Tümü" 
    ? cars 
    : cars.filter(car => car.specs.transmission === filter || car.specs.fuel === filter);

  const filters = ["Tümü", "Otomatik", "Manuel", "Benzin", "Dizel", "Hibrit"];

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Premium <span className="text-primary">Filomuz</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400"
          >
            Tamamı yeni nesil Renault Clio modellerinden oluşan, her ihtiyaca uygun, düşük kilometreli ve yetkili servis bakımlı araçlarımız.
          </motion.p>
        </div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 bg-carbon-200/50 p-4 rounded-2xl border border-white/5"
        >
          <div className="flex items-center text-white font-medium mb-4 md:mb-0">
            <SlidersHorizontal className="w-5 h-5 mr-3 text-primary" />
            <span>Filtrele:</span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === f 
                  ? "bg-primary text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]" 
                  : "bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCars.map((car, index) => (
            <CarCard key={car.id} car={car} index={index} />
          ))}
        </div>

        {filteredCars.length === 0 && (
          <div className="text-center py-24 text-gray-500">
            <p className="text-xl">Bu filtreye uygun araç bulunamadı.</p>
            <button 
              onClick={() => setFilter("Tümü")}
              className="mt-4 text-primary hover:underline"
            >
              Filtreyi Temizle
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
