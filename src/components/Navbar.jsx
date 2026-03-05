// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { cartCount, openCart } = useCart(); // Ambil data dari global context

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-40 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="font-serif text-2xl font-bold text-brand-charcoal tracking-widest uppercase">
          Red Clatter.
        </a>
        
        <div className="flex items-center gap-8 md:gap-10">
          <div className="hidden md:flex items-center gap-10">
            <a href="#about" className="text-sm font-medium tracking-wide hover:text-brand-orange transition-colors">Story</a>
            <a href="#shop" className="text-sm font-medium tracking-wide hover:text-brand-orange transition-colors">Collection</a>
          </div>
          
          {/* Tombol Cart Elegan dengan Icon Shopping Bag */}
          <button 
            onClick={openCart}
            className="relative p-2 text-brand-charcoal hover:text-brand-orange transition-colors group"
            aria-label="Open Cart"
          >
            {/* SVG Icon Shopping Bag Premium */}
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth="1.5" 
              stroke="currentColor" 
              className="w-6 h-6 transition-transform group-hover:scale-105"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>

            {/* Floating Badge (Hanya muncul jika ada barang di keranjang) */}
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-orange text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}