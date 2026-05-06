export interface Car {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  gallery: string[];
  specs: {
    transmission: "Manuel" | "Otomatik";
    fuel: "Benzin" | "Dizel" | "Hibrit";
    capacity: number;
    luggage: number;
    ac: boolean;
  };
  features: string[];
  description: string;
  year: number;
}

export const cars: Car[] = [
  {
    id: "clio-1",
    slug: "renault-clio-joy-1",
    name: "Renault Clio Joy 1.0 SCe",
    price: 950,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=2070",
    gallery: [
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=2072"
    ],
    specs: { transmission: "Manuel", fuel: "Benzin", capacity: 5, luggage: 391, ac: true },
    features: ["Hız Sabitleyici", "Bluetooth", "Yokuş Kalkış Desteği", "LED Farlar"],
    description: "Şehir içi ulaşımda mükemmel pratiklik ve yakıt ekonomisi sunan Renault Clio Joy. Minimalist tasarımı ve gelişmiş sürüş dinamikleriyle her yolculuğunuzda premium hissi yaşayın.",
    year: 2023
  },
  {
    id: "clio-2",
    slug: "renault-clio-touch-1",
    name: "Renault Clio Touch 1.0 TCe X-Tronic",
    price: 1100,
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=2070",
    gallery: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=2070"
    ],
    specs: { transmission: "Otomatik", fuel: "Benzin", capacity: 5, luggage: 391, ac: true },
    features: ["Apple CarPlay", "Geri Görüş Kamerası", "Otomatik Klima", "Hız Sabitleyici", "LED Farlar"],
    description: "Otomatik vitesin rahatlığını ve Touch donanımının premium detaylarını bir arada sunan model. Uzun yolda ve şehir içinde maksimum konfor için tasarlandı.",
    year: 2023
  },
  {
    id: "clio-3",
    slug: "renault-clio-icon-1",
    name: "Renault Clio Icon 1.0 TCe X-Tronic",
    price: 1250,
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=2072",
    gallery: [
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=2072",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=2070"
    ],
    specs: { transmission: "Otomatik", fuel: "Benzin", capacity: 5, luggage: 391, ac: true },
    features: ["Hayalet Ekran", "Apple CarPlay / Android Auto", "Geri Görüş Kamerası", "Park Sensörü", "Elmas Kesim Jantlar", "Otomatik Klima"],
    description: "Serinin en donanımlı versiyonu olan Icon ile lüksü yeniden tanımlayın. Hayalet ekran ve geniş multimedya sistemi ile teknoloji parmaklarınızın ucunda.",
    year: 2024
  },
  {
    id: "clio-4",
    slug: "renault-clio-joy-2",
    name: "Renault Clio Joy 1.5 Blue dCi",
    price: 1050,
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=2070",
    gallery: [
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=2070"
    ],
    specs: { transmission: "Manuel", fuel: "Dizel", capacity: 5, luggage: 391, ac: true },
    features: ["Hız Sabitleyici", "Bluetooth", "Yokuş Kalkış Desteği", "Düşük Yakıt Tüketimi"],
    description: "Uzun yolculukların vazgeçilmezi. Blue dCi motor teknolojisi ile inanılmaz düşük yakıt tüketimi ve yüksek tork sunar.",
    year: 2022
  },
  {
    id: "clio-5",
    slug: "renault-clio-e-tech",
    name: "Renault Clio E-Tech Full Hybrid",
    price: 1400,
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=2070",
    gallery: [
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=2072"
    ],
    specs: { transmission: "Otomatik", fuel: "Hibrit", capacity: 5, luggage: 300, ac: true },
    features: ["Elektrikli Sürüş", "Rejeneratif Frenleme", "Hayalet Ekran", "Apple CarPlay", "Geri Görüş Kamerası", "Özel E-Tech Tasarımı"],
    description: "Geleceğin teknolojisi bugün sizinle. E-Tech hibrit sistemi sayesinde şehir içinde %80'e varan elektrikli sürüş deneyimi ve maksimum ekonomi.",
    year: 2024
  },
  {
    id: "clio-6",
    slug: "renault-clio-touch-2",
    name: "Renault Clio Touch 1.0 TCe",
    price: 1000,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=2070",
    gallery: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=2070"
    ],
    specs: { transmission: "Manuel", fuel: "Benzin", capacity: 5, luggage: 391, ac: true },
    features: ["Apple CarPlay", "Dokunmatik Ekran", "Hız Sabitleyici"],
    description: "Touch donanımının konforu, manuel vitesin dinamizmi ile birleşiyor. Hem ekonomik hem de eğlenceli bir sürüş.",
    year: 2023
  },
  {
    id: "clio-7",
    slug: "renault-clio-icon-2",
    name: "Renault Clio Icon 1.0 TCe (Kırmızı)",
    price: 1250,
    image: "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?auto=format&fit=crop&q=80&w=2070",
    gallery: [
      "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?auto=format&fit=crop&q=80&w=2070"
    ],
    specs: { transmission: "Otomatik", fuel: "Benzin", capacity: 5, luggage: 391, ac: true },
    features: ["Hayalet Ekran", "Geri Görüş Kamerası", "Premium Ses Sistemi", "Kırmızı Özel Renk"],
    description: "Göz alıcı alev kırmızısı rengiyle Icon donanım. Gittiğiniz her yerde dikkatleri üzerinize çekin.",
    year: 2024
  },
  {
    id: "clio-8",
    slug: "renault-clio-joy-3",
    name: "Renault Clio Joy 1.0 SCe (Beyaz)",
    price: 950,
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&q=80&w=2096",
    gallery: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&q=80&w=2096"
    ],
    specs: { transmission: "Manuel", fuel: "Benzin", capacity: 5, luggage: 391, ac: true },
    features: ["Hız Sabitleyici", "Bluetooth", "LED Farlar"],
    description: "Sade, temiz ve pratik. İş seyahatleri ve günlük kullanımlar için en ideal ve ekonomik çözüm.",
    year: 2023
  },
  {
    id: "clio-9",
    slug: "renault-clio-touch-3",
    name: "Renault Clio Touch 1.0 TCe X-Tronic (Siyah)",
    price: 1100,
    image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=2115",
    gallery: [
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=2115"
    ],
    specs: { transmission: "Otomatik", fuel: "Benzin", capacity: 5, luggage: 391, ac: true },
    features: ["Apple CarPlay", "Geri Görüş Kamerası", "Otomatik Klima", "Siyah İnci Rengi"],
    description: "Premium siyah inci rengiyle Touch donanım. Asil duruşu ve otomatik vites rahatlığıyla öne çıkıyor.",
    year: 2023
  },
  {
    id: "clio-10",
    slug: "renault-clio-rs-line",
    name: "Renault Clio RS Line 1.0 TCe X-Tronic",
    price: 1350,
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=2070",
    gallery: [
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=2070"
    ],
    specs: { transmission: "Otomatik", fuel: "Benzin", capacity: 5, luggage: 391, ac: true },
    features: ["RS Line Tasarım", "Spor Koltuklar", "Hayalet Ekran", "Geri Görüş Kamerası", "Özel Jantlar", "Apple CarPlay"],
    description: "Sportif ruhu yansıtan RS Line. Dinamik tasarımı ve özel spor detaylarıyla sıradanlığa meydan okuyun.",
    year: 2024
  }
];
