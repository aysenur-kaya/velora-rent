import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { ChevronRight, Settings2, Fuel, Users, Briefcase, CheckCircle2 } from "lucide-react";
import { cars } from "@/data/cars";
import ReservationForm from "@/components/forms/ReservationForm";
import CarCard from "@/components/ui/CarCard";

// Generate static routes
export async function generateStaticParams() {
  return cars.map((car) => ({
    slug: car.slug,
  }));
}

// SEO Metadata
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const car = cars.find((c) => c.slug === params.slug);
  
  if (!car) {
    return { title: "Araç Bulunamadı" };
  }

  return {
    title: `${car.name} Kiralama | Velora Rent`,
    description: `${car.name} model aracımızı uygun fiyatlarla kiralayın. Özellikler: ${car.specs.transmission}, ${car.specs.fuel}. ${car.description}`,
    openGraph: {
      title: `${car.name} Kiralama | Velora Rent`,
      description: car.description,
      images: [car.image],
    },
    alternates: {
      canonical: `https://velorarent.com/arac/${car.slug}`,
    }
  };
}

export default function CarDetailPage({ params }: { params: { slug: string } }) {
  const car = cars.find((c) => c.slug === params.slug);

  if (!car) {
    notFound();
  }

  // Related cars (different from current)
  const relatedCars = cars.filter(c => c.id !== car.id).slice(0, 3);

  // Schema Markup
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CarRental",
    "name": "Velora Rent",
    "image": car.image,
    "description": car.description,
    "priceRange": `${car.price} ₺`,
    "vehicle": {
      "@type": "Car",
      "name": car.name,
      "modelDate": car.year.toString(),
      "vehicleConfiguration": car.specs.transmission,
      "vehicleInteriorType": car.specs.ac ? "Klimalı" : "Klimasız",
      "driveWheelConfiguration": "Önden Çekişli"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen bg-background pt-24 pb-24">
        <div className="container mx-auto px-4 md:px-8">
          
          {/* Breadcrumbs */}
          <nav className="flex items-center text-sm text-gray-400 mb-8">
            <Link href="/" className="hover:text-primary transition-colors">Ana Sayfa</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link href="/filomuz" className="hover:text-primary transition-colors">Filomuz</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-white">{car.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Column: Details */}
            <div className="lg:col-span-2 space-y-12">
              
              {/* Gallery */}
              <div className="space-y-4">
                <div className="relative h-64 md:h-[500px] w-full rounded-2xl overflow-hidden border border-white/10 group">
                  <Image
                    src={car.image}
                    alt={car.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">{car.name}</h1>
                    <span className="inline-block px-3 py-1 bg-primary/20 border border-primary/50 text-primary text-sm font-medium rounded-full">
                      {car.year} Model
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {car.gallery.map((img, i) => (
                    <div key={i} className="relative h-24 md:h-32 rounded-xl overflow-hidden border border-white/10 cursor-pointer hover:border-primary/50 transition-colors">
                      <Image src={img} alt={`${car.name} Detay ${i}`} fill className="object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Specs Grid */}
              <div className="bg-carbon-200/50 rounded-2xl p-8 border border-white/5">
                <h2 className="text-2xl font-bold text-white mb-6">Teknik Özellikler</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="flex flex-col items-center justify-center p-4 bg-white/5 rounded-xl text-center">
                    <Settings2 className="w-8 h-8 text-primary mb-3" />
                    <span className="text-gray-400 text-sm mb-1">Vites</span>
                    <span className="text-white font-medium">{car.specs.transmission}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 bg-white/5 rounded-xl text-center">
                    <Fuel className="w-8 h-8 text-primary mb-3" />
                    <span className="text-gray-400 text-sm mb-1">Yakıt</span>
                    <span className="text-white font-medium">{car.specs.fuel}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 bg-white/5 rounded-xl text-center">
                    <Users className="w-8 h-8 text-primary mb-3" />
                    <span className="text-gray-400 text-sm mb-1">Kapasite</span>
                    <span className="text-white font-medium">{car.specs.capacity} Kişi</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 bg-white/5 rounded-xl text-center">
                    <Briefcase className="w-8 h-8 text-primary mb-3" />
                    <span className="text-gray-400 text-sm mb-1">Bagaj</span>
                    <span className="text-white font-medium">{car.specs.luggage} Litre</span>
                  </div>
                </div>
              </div>

              {/* SEO Content & Description */}
              <div className="prose prose-invert max-w-none">
                <h2 className="text-2xl font-bold text-white mb-4">{car.name} Kiralama Ayrıcalığı</h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-8">{car.description}</p>
                
                <h3 className="text-xl font-bold text-white mb-4">Öne Çıkan Donanımlar</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {car.features.map((feature, i) => (
                    <div key={i} className="flex items-center text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                
                {/* Extra SEO Content Text */}
                <div className="mt-8 text-gray-400 text-sm leading-relaxed">
                  <h3 className="text-white font-bold text-lg mb-2">Güvenli ve Konforlu Bir Yolculuk</h3>
                  <p className="mb-4">
                    Velora Rent güvencesiyle kiralayacağınız {car.name}, periyodik bakımları yetkili servislerde eksiksiz olarak yapılmış, yüksek güvenlik standartlarına sahip bir araçtır. Şehir içi ulaşımlarınızda pratikliğiyle öne çıkarken, uzun yollarda sunduğu konfor ve yakıt ekonomisi ile bütçenizi korur.
                  </p>
                  <p>
                    {car.name} modelini günlük, haftalık veya aylık olarak en uygun fiyat avantajlarıyla kiralayabilirsiniz. Hemen yandaki rezervasyon formunu doldurarak aracınızı ayırtın ve kesintisiz sürüş keyfini deneyimleyin.
                  </p>
                </div>
              </div>

            </div>

            {/* Right Column: Sticky Reservation */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-6">
                
                {/* Price Card */}
                <div className="bg-gradient-to-br from-carbon-100 to-carbon-200 rounded-2xl p-8 border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                  <p className="text-gray-400 mb-2">Günlük Kiralama Bedeli</p>
                  <div className="flex items-end mb-6">
                    <span className="text-5xl font-bold text-white tracking-tight">{car.price}</span>
                    <span className="text-2xl text-gray-400 ml-2 mb-1">₺</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" /> Tam Kapsamlı Sigorta
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" /> 7/24 Yol Yardım
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" /> İptal Güvencesi
                    </li>
                  </ul>
                </div>

                {/* Form */}
                <ReservationForm carName={car.name} />
                
              </div>
            </div>
          </div>

          {/* Related Cars */}
          <div className="mt-24 pt-16 border-t border-white/10">
            <h2 className="text-3xl font-bold text-white mb-8">Benzer Araçlar</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedCars.map((relatedCar, index) => (
                <CarCard key={relatedCar.id} car={relatedCar} index={index} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
