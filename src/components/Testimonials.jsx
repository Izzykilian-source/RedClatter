// src/components/Testimonials.jsx

const REVIEWS = [
  { 
    quote: "Sejak memakai The Victory Planner, meja kerja saya terasa seperti pusat komando. Setiap halamannya membantu saya merancang strategi dengan pikiran yang lebih jernih.", 
    author: "Clarissa T.", 
    role: "Marketing Director",
    // Gambar: Wanita karir profesional dengan kacamata, nuansa editorial
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=200&auto=format&fit=crop"
  },
  { 
    quote: "Kualitas kulit pada desk mat-nya sungguh luar biasa. Red Clatter benar-benar memahami arti kata 'polished' untuk mendukung presisi pekerjaan saya.", 
    author: "Nadia R.", 
    role: "Principal Architect",
    // Gambar: Wanita dengan tatapan fokus dan tegas, sangat cocok untuk profil Arsitek
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop"
  },
  { 
    quote: "Pelayanannya sehangat keluarga, namun sentuhan akhir dan kualitas setiap produknya berani diadu dengan brand luxury dari Eropa. Sangat menginspirasi.", 
    author: "Aline M.", 
    role: "Tech Entrepreneur",
    // Gambar: Wanita muda profesional yang approachable namun berwibawa
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop"
  }
];

export default function Testimonials() {
  return (
    <section className="relative py-32 px-6 md:px-12 bg-brand-charcoal text-white overflow-hidden">
      
      {/* Background Typography Accent */}
      <div className="absolute top-10 left-10 md:top-20 md:left-20 text-[20rem] font-serif text-white/[0.03] leading-none select-none pointer-events-none z-0">
        "
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 border-b border-white/10 pb-10">
          <div className="max-w-2xl">
            <p className="text-brand-orange text-xs font-semibold tracking-widest uppercase mb-4">The Verdict</p>
            <h2 className="font-serif text-5xl md:text-6xl font-bold leading-tight">
              Words of <span className="text-brand-orange italic font-normal">Victory.</span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-gray-400 font-light leading-relaxed text-sm">
              Mendengar langsung dari para wanita luar biasa yang telah menjadikan Red Clatter bagian integral dari rutinitas kesuksesan harian mereka.
            </p>
          </div>
        </div>

        {/* Staggered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {REVIEWS.map((review, idx) => (
            <div 
              key={idx} 
              className={`relative bg-white/5 backdrop-blur-sm p-10 border border-white/10 hover:border-brand-orange/40 hover:bg-white/10 transition-all duration-500 group flex flex-col justify-between ${
                idx === 1 ? 'md:mt-16' : idx === 2 ? 'md:mt-32' : ''
              }`}
            >
              <div>
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-brand-orange">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                    </svg>
                  ))}
                </div>

                <p className="text-gray-200 mb-12 leading-[2] font-light text-lg italic">
                  "{review.quote}"
                </p>
              </div>

              <div className="flex items-center gap-5 pt-8 border-t border-white/10 group-hover:border-brand-orange/30 transition-colors duration-500">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-white/10 border border-white/20 shadow-inner">
                  <img 
                    src={review.image} 
                    alt={review.author} 
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-white text-xl mb-1 tracking-wide">{review.author}</h4>
                  <p className="text-brand-orange text-[10px] tracking-widest uppercase font-semibold">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}