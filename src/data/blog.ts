export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  readTime: number;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "arac-kiralarken-nelere-dikkat-edilmeli",
    title: "Araç Kiralarken Nelere Dikkat Edilmeli?",
    excerpt: "Sorunsuz bir araç kiralama deneyimi için sözleşmeden sigortaya kadar dikkat etmeniz gereken tüm detaylar.",
    content: `Araç kiralama, ister iş seyahatleri ister tatiller için olsun, hayatımızı kolaylaştıran harika bir hizmettir. Ancak kiralama sürecinde dikkat edilmesi gereken bazı önemli noktalar vardır.\n\nÖncelikle kiralama sözleşmesini dikkatlice okumalısınız. Sigorta kapsamı, kilometre sınırı ve yakıt politikası gibi detaylar sözleşmede yer alır. Araç teslim alırken dış ve iç kontrolünü yapıp mevcut çizik veya hasarları tutanağa işletmek, dönüşte yaşanabilecek anlaşmazlıkları önler.\n\nVelora Rent olarak biz, şeffaf fiyatlandırma ve tam kapsamlı sigorta seçeneklerimizle müşterilerimize güven veriyoruz.`,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=2070",
    date: "2023-10-15",
    author: "Velora Editör Ekibi",
    readTime: 4
  },
  {
    id: "2",
    slug: "gunluk-arac-kiralama-avantajlari",
    title: "Günlük Araç Kiralama Avantajları",
    excerpt: "Özellikle şehir içi ulaşımlarda ve kısa süreli ihtiyaçlarda günlük araç kiralamanın size sağlayacağı avantajlar.",
    content: `Günlük araç kiralama, esneklik ve maliyet açısından birçok avantaj sunar. Araç sahibi olmanın getirdiği bakım, kasko, vergi gibi sabit maliyetlerden kurtularak sadece ihtiyacınız olduğu günlerde araç kullanabilirsiniz.\n\nAyrıca ihtiyacınıza uygun aracı seçme özgürlüğünüz vardır. Şehir içinde pratik bir Renault Clio tercih ederken, hafta sonu kaçamaklarında farklı bir model seçebilirsiniz. Günlük kiralamalarda rezervasyon süreci de oldukça hızlı ve pratiktir.`,
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=2070",
    date: "2023-11-02",
    author: "Velora Editör Ekibi",
    readTime: 3
  },
  {
    id: "3",
    slug: "renault-clio-kiralama-neden-populer",
    title: "Renault Clio Kiralama Neden Popüler?",
    excerpt: "Türkiye'de ve dünyada araç kiralama sektörünün en çok tercih edilen modeli Renault Clio'nun başarısının sırları.",
    content: `Renault Clio, araç kiralama filolarının vazgeçilmez bir parçasıdır. Bunun temel nedenlerinden biri sunduğu mükemmel yakıt ekonomisidir. Özellikle şehir içi trafikte bütçe dostu bir sürüş sağlar.\n\nKompakt boyutları sayesinde park sorunu yaşatmazken, iç hacminin genişliği ve konforlu sürüş dinamikleriyle uzun yolda da beklentileri karşılar. Modern teknolojik donanımları, Apple CarPlay desteği ve gelişmiş güvenlik sistemleri, Clio'yu sınıfında lider konumuna taşıyor.\n\nVelora Rent filosunun tamamının Renault Clio'dan oluşması, müşterilerimize standart ve yüksek kaliteli bir deneyim sunma arzumuzun bir sonucudur.`,
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=2072",
    date: "2023-11-20",
    author: "Velora Editör Ekibi",
    readTime: 5
  },
  {
    id: "4",
    slug: "ekonomik-arac-kiralama-ipuclari",
    title: "Ekonomik Araç Kiralama İçin 7 İpucu",
    excerpt: "Bütçenizi sarsmadan, en uygun fiyatlarla nasıl güvenilir araç kiralayabileceğinizin ipuçları.",
    content: `Daha ekonomik araç kiralama için planlamanızı erken yapmalısınız. Erken rezervasyonlar her zaman daha uygun fiyatlar sunar. Seyahat tarihleriniz esnekse, hafta içi kiralama yapmak hafta sonuna göre daha ucuz olabilir.\n\nYakıt politikasını "Dolu Al / Dolu Ver" şeklinde tercih etmek, yakıt maliyetlerini kontrol altında tutmanızı sağlar. Ayrıca gereksiz ek donanımlardan kaçınarak temel ihtiyaçlarınıza yönelik bir araç seçmek maliyeti düşürür. Velora Rent'in tek tip filosu (Renault Clio), operasyonel maliyetleri düşürdüğü için müşterilerimize daha uygun fiyatlar sunabilmemizi sağlamaktadır.`,
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=2070",
    date: "2023-12-05",
    author: "Velora Editör Ekibi",
    readTime: 4
  }
];
