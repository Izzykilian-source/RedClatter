// src/components/Blog.jsx
import { useState } from 'react';

const ARTICLES = [
  { 
    id: 1, 
    category: "Workspace Styling",
    title: "5 Essential Items for a Confident Workspace", 
    date: "Oct 12, 2024", 
    author: "Izzy",
    excerpt: "Tata letak meja kerja Anda berbicara banyak tentang gaya kerja Anda. Mari ciptakan ruang yang tidak hanya fungsional, tetapi juga menginspirasi kemenangan harian.", 
    content: "Ruang kerja adalah cerminan dari pikiran kita. Jika meja Anda berantakan, kemungkinan besar pikiran Anda juga akan sulit untuk fokus. Dalam artikel ini, kita akan membahas lima elemen esensial yang wajib ada di meja kerja seorang wanita profesional.\n\nPertama, pencahayaan alami atau lampu meja dengan temperatur hangat. Kedua, alat tulis premium—seperti Executive Brass Pen dari koleksi kami—yang memberikan sensasi berbeda saat Anda menandatangani dokumen penting. Ketiga, sentuhan personal seperti tanaman kecil atau pigura foto. Keempat, manajemen kabel yang rapi. Dan terakhir, sebuah planner berkualitas untuk menjaga hari Anda tetap terstruktur.\n\nIngat, berinvestasi pada ruang kerja Anda adalah berinvestasi pada karir Anda.",
    image: "https://images.unsplash.com/photo-1513128034602-7814ccaddd4e?auto=format&fit=crop&w=1200&q=80"
  },
  { 
    id: 2, 
    category: "Productivity",
    title: "The Psychology of Color in Your Office", 
    date: "Sep 28, 2024", 
    author: "Ratih",
    excerpt: "Mengapa sentuhan oranye dapat meningkatkan antusiasme, dan bagaimana warna netral menjaga fokus Anda sepanjang hari.", 
    content: "Pernahkah Anda menyadari mengapa Red Clatter memilih warna oranye dan charcoal sebagai identitas? Ini bukan sekadar keputusan estetika, melainkan berbasis psikologi warna.\n\nWarna oranye melambangkan energi, kehangatan, dan rasa kemenangan. Memiliki aksen oranye di meja kerja Anda (misalnya dari sampul planner atau alat tulis) dapat secara bawah sadar memicu semangat saat Anda merasa lelah di tengah hari. Sementara itu, warna-warna dasar seperti beige dan charcoal berfungsi sebagai penyeimbang yang menenangkan mata dan menjaga fokus tetap tajam.\n\nMenciptakan harmoni warna di meja kerja Anda adalah langkah pertama menuju produktivitas yang sehat tanpa mengorbankan gaya.",
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80"
  },
  { 
    id: 3, 
    category: "Career & Mindset",
    title: "Embracing the 'Small Wins' Routine", 
    date: "Sep 15, 2024", 
    author: "Nora",
    excerpt: "Kesuksesan besar dibangun dari kemenangan-kemenangan kecil yang dirayakan setiap hari di balik meja kerja Anda.", 
    content: "Kita sering kali terlalu fokus pada tujuan akhir—promosi jabatan, peluncuran proyek besar, atau target penjualan kuartalan—sehingga kita lupa merayakan kemenangan kecil (small wins) sehari-hari.\n\nMenyelesaikan to-do list sebelum jam 12 siang adalah sebuah kemenangan. Menata ulang meja kerja Anda di akhir hari adalah sebuah kemenangan. Merayakan hal-hal ini menciptakan siklus dopamin yang positif di otak Anda.\n\nMulailah dengan mencoret tugas di planner Anda dengan pena favorit Anda. Rasakan sensasi tintanya. Berhentilah sejenak, tarik napas, dan sadari bahwa Anda sedang melangkah maju. Red Clatter didirikan dengan filosofi ini: mendampingi Anda merayakan setiap langkah kecil menuju puncak.",
    image: "https://images.unsplash.com/photo-1507206130118-b5907f817163?auto=format&fit=crop&w=1200&q=80"
  },
];

export default function Blog() {
  const [activeArticle, setActiveArticle] = useState(null);

  const handleOpenArticle = (article) => {
    setActiveArticle(article);
    setTimeout(() => {
      document.getElementById('blog').scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <section id="blog" className="py-24 px-6 md:px-12 bg-white relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Tetap Muncul di Mode Grid Saja */}
        {!activeArticle && (
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <p className="text-brand-orange text-xs font-semibold tracking-widest uppercase mb-3">Our Journal</p>
              <h2 className="font-serif text-4xl font-bold text-brand-charcoal">Insights & Inspiration</h2>
            </div>
          </div>
        )}

        {activeArticle ? (
          // --- NEW DYNAMIC ARTICLE VIEW (Editorial Mode) ---
          <div className="w-full animate-fade-in pb-12">
            
            {/* Tombol Back Clean */}
            <div className="mb-12">
              <button 
                onClick={() => setActiveArticle(null)}
                className="group flex items-center gap-3 text-xs font-semibold tracking-widest uppercase text-brand-charcoal hover:text-brand-orange transition-colors"
              >
                <span className="transform group-hover:-translate-x-1 transition-transform text-lg leading-none mb-[2px]">&larr;</span> 
                Back to Journal
              </button>
            </div>

            {/* Article Header (Centered & Elegant) */}
            <div className="max-w-4xl mx-auto text-center mb-16">
              <div className="flex items-center justify-center gap-4 text-xs tracking-widest uppercase text-gray-400 mb-8">
                <span className="text-brand-orange font-semibold">{activeArticle.category}</span>
                <span>•</span>
                <span>{activeArticle.date}</span>
              </div>
              
              <h3 className="font-serif text-4xl md:text-6xl font-bold text-brand-charcoal leading-[1.1] mb-10">
                {activeArticle.title}
              </h3>
              
              <p className="text-xs uppercase tracking-widest text-brand-charcoal font-medium border-t border-b border-gray-100 py-3 inline-block px-8">
                Written by <span className="text-brand-orange">{activeArticle.author}</span>
              </p>
            </div>

            {/* Panoramic Hero Image */}
            <div className="w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-gray-50 mb-16">
              <img 
                src={activeArticle.image} 
                alt={activeArticle.title} 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Article Content (Narrow Readability Width) */}
            <div className="max-w-2xl mx-auto">
              <div className="text-gray-600 leading-[2.2] font-light text-lg whitespace-pre-line">
                {/* Manual Drop Cap - Jauh lebih organik dan stabil */}
                <span className="float-left text-7xl font-serif text-brand-orange leading-none pr-4 pt-2">
                  {activeArticle.content.charAt(0)}
                </span>
                {activeArticle.content.slice(1)}
              </div>
              
              {/* Aesthetic Ending Mark */}
              <div className="mt-16 flex justify-center items-center gap-2">
                <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
                <span className="w-1.5 h-1.5 bg-brand-orange rounded-full"></span>
                <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
              </div>
            </div>

          </div>
        ) : (
          // --- GRID VIEW (Daftar Artikel) ---
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {ARTICLES.map((article, index) => (
              <div 
                key={article.id} 
                className={`group cursor-pointer flex flex-col ${index === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`}
                onClick={() => handleOpenArticle(article)}
              >
                <div className="relative aspect-[4/3] w-full mb-6 overflow-hidden bg-gray-100">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-brand-charcoal/0 group-hover:bg-brand-charcoal/10 transition-colors duration-500"></div>
                </div>
                
                <div className="flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs tracking-widest uppercase text-gray-400 mb-4">
                    <span className="text-brand-orange font-semibold">{article.category}</span>
                  </div>
                  
                  <h3 className="font-serif text-2xl md:text-3xl font-bold mb-4 text-brand-charcoal group-hover:text-brand-orange transition-colors leading-snug">
                    {article.title}
                  </h3>
                  
                  <p className="text-gray-500 font-light leading-relaxed mb-8 line-clamp-3">
                    {article.excerpt}
                  </p>
                  
                  <div className="mt-auto">
                    <span className="text-xs font-semibold tracking-widest uppercase text-brand-charcoal border-b border-brand-charcoal pb-1 group-hover:text-brand-orange group-hover:border-brand-orange transition-colors">
                      Read Journal
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}