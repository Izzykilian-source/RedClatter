// 1. Import gambar langsung dari folder lokal
import heroImage from '../assets/download.jpg'; 

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 overflow-hidden flex items-center min-h-[90vh]">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-beige -z-10 rounded-bl-[100px]"></div>

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <div className="max-w-xl">
          {/* Perhatikan penambahan tracking-tight dan spasi agar tidak terlihat kaku */}
          <h1 className="font-serif text-5xl md:text-7xl font-bold leading-none mb-6 tracking-tight text-brand-charcoal">
            Command Your <br />
            <span className="text-brand-orange italic font-normal tracking-normal">Workspace.</span>
          </h1>
          <p className="text-lg text-gray-500 mb-10 leading-relaxed font-light">
            Perlengkapan kantor premium untuk wanita profesional. Rayakan setiap kemenangan kecil dengan meja kerja yang mencerminkan kepercayaan diri dan ambisi Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#shop" className="bg-brand-orange text-white px-8 py-4 text-center text-sm tracking-widest uppercase font-medium rounded-none hover:bg-brand-charcoal transition-all duration-300">
              Shop Collection
            </a>
          </div>
        </div>
        
        <div className="relative h-[450px] md:h-[600px] w-full">
          {/* Aksen organik berupa kotak bayangan di belakang gambar */}
          <div className="absolute inset-0 bg-brand-charcoal translate-x-4 translate-y-4 rounded-sm -z-10"></div>
          
          {/* 2. Gunakan variabel gambar di tag src */}
          <img 
            src={heroImage} 
            alt="Polished office aesthetic" 
            className="object-cover w-full h-full rounded-sm border border-gray-100"
          />
        </div>
      </div>
    </section>
  );
}