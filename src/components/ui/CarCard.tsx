"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Briefcase, Settings2, Fuel } from "lucide-react";
import { Car } from "@/data/cars";

interface CarCardProps {
  car: Car;
  index: number;
}

export default function CarCard({ car, index }: CarCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="glass-card group overflow-hidden flex flex-col h-full"
    >
      <div className="relative h-48 sm:h-56 w-full overflow-hidden">
        <Image
          src={car.image}
          alt={car.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Price Tag */}
        <div className="absolute bottom-4 left-4">
          <p className="text-white text-sm font-medium opacity-80 mb-1">Günlük</p>
          <p className="text-white text-2xl font-bold flex items-baseline">
            {car.price} ₺
          </p>
        </div>
      </div>

      <div className="p-5 flex-grow flex flex-col">
        <h3 className="text-lg font-bold text-white mb-4 line-clamp-1 group-hover:text-primary transition-colors">
          {car.name}
        </h3>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center text-gray-400 text-sm">
            <Settings2 className="w-4 h-4 mr-2 text-primary" />
            {car.specs.transmission}
          </div>
          <div className="flex items-center text-gray-400 text-sm">
            <Fuel className="w-4 h-4 mr-2 text-primary" />
            {car.specs.fuel}
          </div>
          <div className="flex items-center text-gray-400 text-sm">
            <Users className="w-4 h-4 mr-2 text-primary" />
            {car.specs.capacity} Kişi
          </div>
          <div className="flex items-center text-gray-400 text-sm">
            <Briefcase className="w-4 h-4 mr-2 text-primary" />
            {car.specs.luggage} L
          </div>
        </div>

        <div className="mt-auto">
          <Link
            href={`/arac/${car.slug}`}
            className="block w-full py-3 px-4 bg-white/5 hover:bg-primary text-white text-center rounded-xl font-medium transition-all duration-300 border border-white/10 hover:border-primary group-hover:shadow-[0_0_20px_rgba(239,68,68,0.3)]"
          >
            Hemen İncele
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
