// src/components/About.jsx
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function About() {
  // Buat referensi untuk gambar dan teks
  const [imageRef, imageVisible] = useScrollReveal({ threshold: 0.2 });
  const [textRef, textVisible] = useScrollReveal({ threshold: 0.2 });

  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-brand-beige/30 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* Kolom Gambar */}
        <div 
          ref={imageRef} 
          className={`order-2 md:order-1 relative opacity-0 ${imageVisible ? 'animate-fade-in-up' : ''}`}
        >
          <div className="absolute -top-6 -left-6 w-24 h-24 bg-brand-orange/10 rounded-full -z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Red Clatter Storefront" 
            className="rounded-sm shadow-lg object-cover h-[500px] w-full"
          />
        </div>
        
        {/* Kolom Teks dengan delay sedikit jika diperlukan */}
        <div 
          ref={textRef} 
          className={`order-1 md:order-2 opacity-0 ${textVisible ? 'animate-fade-in-up' : ''}`}
          style={{ animationDelay: '200ms' }} // Efek delay berurutan
        >
          <h2 className="font-serif text-4xl font-bold text-brand-charcoal mb-6">
            A Legacy of <span className="text-brand-orange italic">Polish & Purpose</span>
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Berawal dari toko keluarga kecil, Red Clatter telah berkembang menjadi destinasi utama bagi wanita profesional yang menghargai kualitas dan estetika. Kami percaya bahwa lingkungan kerja Anda harus mencerminkan ambisi Anda.
          </p>
          <div className="grid grid-cols-2 gap-6 mt-8">
            <div>
              <h4 className="font-bold text-lg mb-2 text-brand-charcoal">Unwavering Quality</h4>
              <p className="text-sm text-gray-500">Material premium yang dirancang untuk bertahan lama.</p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-2 text-brand-charcoal">Empowering Design</h4>
              <p className="text-sm text-gray-500">Estetika feminin yang kuat dan meningkatkan rasa percaya diri.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}