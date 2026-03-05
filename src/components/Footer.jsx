// src/components/Footer.jsx

export default function Footer() {
  // Fungsi untuk scroll mulus kembali ke atas
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-neutral pt-24 pb-8 border-t border-brand-beige/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-20">
          
          {/* Brand Col (Lebih lebar) */}
          <div className="md:col-span-5">
            <h3 className="font-serif text-3xl font-bold text-brand-charcoal mb-6">Red Clatter.</h3>
            <p className="text-gray-500 max-w-sm font-light leading-relaxed mb-8">
              Lebih dari sekadar perlengkapan kantor. Kami merancang setiap detail untuk menginspirasi kemenangan harian Anda dan merepresentasikan profesionalisme tanpa kompromi.
            </p>
            {/* Social Icons SVG */}
            <div className="flex gap-5">
              <a href="#" className="text-gray-400 hover:text-brand-orange transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-orange transition-colors" aria-label="LinkedIn">
                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Links Col 1 */}
          <div className="md:col-span-2 md:col-start-7">
            <h4 className="font-semibold text-brand-charcoal text-xs tracking-widest uppercase mb-6">Discover</h4>
            <ul className="space-y-4 text-gray-500 font-light text-sm">
              <li><a href="#shop" className="hover:text-brand-orange hover:translate-x-1 inline-block transition-transform duration-300">Shop Collection</a></li>
              <li><a href="#about" className="hover:text-brand-orange hover:translate-x-1 inline-block transition-transform duration-300">Our Story</a></li>
              <li><a href="#team" className="hover:text-brand-orange hover:translate-x-1 inline-block transition-transform duration-300">The Team</a></li>
              <li><a href="#blog" className="hover:text-brand-orange hover:translate-x-1 inline-block transition-transform duration-300">Journal</a></li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div className="md:col-span-4">
            <h4 className="font-semibold text-brand-charcoal text-xs tracking-widest uppercase mb-6">Get in Touch</h4>
            <ul className="space-y-4 text-gray-500 font-light text-sm">
              <li>
                <a href="mailto:hello@redclatter.com" className="hover:text-brand-orange transition-colors">hello@redclatter.com</a>
              </li>
              <li>
                <p>Jl. Sudirman No. 45<br/>Jakarta Selatan, 12190</p>
              </li>
              <li className="pt-2">
                <p className="text-brand-charcoal font-medium">Senin - Jumat | 09:00 - 17:00</p>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar (Copyright & Policies) */}
        <div className="border-t border-brand-charcoal/10 pt-8 mt-8 flex flex-col-reverse md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-400 font-light tracking-wide">
            &copy; {new Date().getFullYear()} Red Clatter. Designed in Jakarta.
          </p>
          
          <div className="flex items-center gap-6 text-xs text-gray-400 font-light tracking-wide">
            <a href="#" className="hover:text-brand-charcoal transition-colors">Privacy Policy</a>
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            <a href="#" className="hover:text-brand-charcoal transition-colors">Terms of Service</a>
            
            {/* Tombol Back to Top */}
            <button 
              onClick={scrollToTop}
              className="ml-4 flex items-center gap-2 text-brand-charcoal hover:text-brand-orange font-medium uppercase tracking-widest transition-colors group"
            >
              Top
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 group-hover:-translate-y-1 transition-transform">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}