// src/components/Information.jsx
import { useState } from 'react';

const FAQS = [
  { 
    question: "Apakah produk Red Clatter memiliki garansi?", 
    answer: "Tentu. Setiap perlengkapan kantor premium kami dilengkapi dengan garansi cacat produksi selama 1 tahun. Kami menjamin 'The Red Clatter Standard' di setiap jahitan dan detail material." 
  },
  { 
    question: "Berapa lama waktu pengiriman reguler?", 
    answer: "Untuk area Jabodetabek memakan waktu 1-2 hari kerja. Di luar itu memakan waktu 3-5 hari kerja. Setiap paket akan dikemas dengan rapi menggunakan kotak eksklusif dan pita khas kami." 
  },
  { 
    question: "Apakah melayani pemesanan untuk corporate/tim?", 
    answer: "Sangat bisa. Kami memiliki layanan 'Corporate Gifting' dengan penawaran khusus dan opsi personalisasi (seperti grafir inisial atau logo perusahaan). Silakan hubungi email kami untuk detailnya." 
  },
  { 
    question: "Bagaimana kebijakan pengembalian barang (Return Policy)?", 
    answer: "Kenyamanan Anda adalah prioritas kami. Jika produk tidak sesuai ekspektasi, Anda dapat mengembalikannya dalam waktu 7 hari setelah diterima, selama produk belum digunakan dan label masih terpasang." 
  },
];

export default function Information() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="information" className="py-24 px-6 md:px-12 bg-white relative">
      {/* Aksen Background Tipis */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-beige to-transparent"></div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
        
        {/* Left Column: Why Choose Us (Porsi lebih lebar di desktop) */}
        <div className="lg:col-span-5">
          <p className="text-brand-orange text-xs font-semibold tracking-widest uppercase mb-3">The Foundation</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-charcoal mb-8 leading-tight">
            The Red Clatter <br/> Standard.
          </h2>
          <p className="text-gray-500 mb-12 font-light leading-relaxed">
            Kami bukan sekadar toko alat tulis. Kami adalah manifestasi dari profesionalisme Anda. Setiap produk dikurasi dengan standar ketat untuk memastikan meja kerja Anda selalu memancarkan aura kemenangan.
          </p>
          
          {/* List Keunggulan dengan Editorial Style */}
          <div className="space-y-10">
            <div className="relative pl-6">
              <span className="absolute -left-2 -top-6 font-serif text-6xl text-brand-beige/60 font-bold select-none -z-10">01</span>
              <h4 className="font-bold text-brand-charcoal text-lg tracking-wide">Impeccable Reputation</h4>
              <p className="text-sm text-gray-500 mt-2 font-light leading-relaxed">Dipercaya oleh ribuan wanita profesional sejak 2018 sebagai standar elegan ruang kerja.</p>
            </div>
            
            <div className="relative pl-6">
              <span className="absolute -left-2 -top-6 font-serif text-6xl text-brand-beige/60 font-bold select-none -z-10">02</span>
              <h4 className="font-bold text-brand-charcoal text-lg tracking-wide">Polished Aesthetics</h4>
              <p className="text-sm text-gray-500 mt-2 font-light leading-relaxed">Desain yang bersih, modern, dan tidak lekang oleh waktu. Cocok untuk eksekutif hingga pengusaha.</p>
            </div>

            <div className="relative pl-6">
              <span className="absolute -left-2 -top-6 font-serif text-6xl text-brand-beige/60 font-bold select-none -z-10">03</span>
              <h4 className="font-bold text-brand-charcoal text-lg tracking-wide">Family Crafted</h4>
              <p className="text-sm text-gray-500 mt-2 font-light leading-relaxed">Pendekatan hangat ala toko keluarga dengan kontrol kualitas sekelas brand luxury internasional.</p>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive FAQ */}
        <div className="lg:col-span-7 bg-brand-neutral/40 p-8 md:p-12 border border-brand-beige/30">
          <h3 className="font-serif text-3xl font-bold text-brand-charcoal mb-10">Frequently Asked Questions</h3>
          
          <div className="space-y-2">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              
              return (
                <div key={index} className="border-b border-gray-200/60 last:border-0 pb-2">
                  <button 
                    onClick={() => toggleFAQ(index)}
                    className="w-full py-4 flex justify-between items-center text-left group focus:outline-none"
                  >
                    <span className={`font-medium transition-colors duration-300 pr-8 ${isOpen ? 'text-brand-orange' : 'text-brand-charcoal group-hover:text-brand-orange'}`}>
                      {faq.question}
                    </span>
                    <span className={`text-2xl font-light transition-transform duration-500 ${isOpen ? 'rotate-45 text-brand-orange' : 'text-gray-400 group-hover:text-brand-orange'}`}>
                      +
                    </span>
                  </button>
                  
                  {/* Efek transisi tinggi menggunakan max-height */}
                  <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100 mb-6' : 'max-h-0 opacity-0'}`}>
                    <p className="text-gray-500 text-sm font-light leading-relaxed pr-6 border-l-2 border-brand-orange/20 pl-4 ml-1">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}