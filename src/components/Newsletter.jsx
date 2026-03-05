// src/components/Newsletter.jsx
export default function Newsletter() {
  return (
    <section id="newsletter" className="relative py-24 px-6 md:px-12 bg-brand-charcoal overflow-hidden text-center">
      {/* Background Pattern/Aesthetic */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      <div className="relative z-10 max-w-2xl mx-auto text-white">
        <h2 className="font-serif text-4xl font-bold mb-4">Join the Inner Circle</h2>
        <p className="text-gray-300 mb-10 text-lg">
          Dapatkan akses awal ke koleksi baru, penawaran eksklusif, dan inspirasi ruang kerja langsung di kotak masuk Anda.
        </p>
        
        <form className="flex flex-col sm:flex-row gap-4 justify-center" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="px-6 py-4 w-full sm:w-96 text-brand-charcoal rounded-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
            required
          />
          <button 
            type="submit" 
            className="bg-brand-orange text-white px-8 py-4 font-medium rounded-sm hover:bg-white hover:text-brand-orange transition-colors duration-300"
          >
            Subscribe
          </button>
        </form>
        <p className="text-xs text-gray-400 mt-4">Kami menghargai privasi Anda. Bebas berhenti berlangganan kapan saja.</p>
      </div>
    </section>
    
  );
  
}