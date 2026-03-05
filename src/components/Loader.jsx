// src/components/Loader.jsx
import { useState, useEffect } from 'react';

export default function Loader() {
  const [isLoading, setIsLoading] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Kunci scroll saat loading agar user tidak bisa scroll ke bawah
    document.body.style.overflow = 'hidden';

    // Mulai proses fade-out setelah 1.5 detik
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
      document.body.style.overflow = 'unset'; // Kembalikan fungsi scroll
    }, 1500);

    // Hapus komponen sepenuhnya dari DOM setelah animasi fade selesai
    const removeTimer = setTimeout(() => {
      setIsLoading(false);
    }, 2200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div 
      className={`fixed inset-0 z-[100] bg-brand-charcoal flex flex-col items-center justify-center transition-opacity duration-700 ease-in-out ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Teks Logo yang muncul perlahan */}
      <div className="overflow-hidden">
        <h1 className="font-serif text-4xl md:text-5xl text-white font-bold tracking-widest uppercase animate-fade-in-up">
          Red Clatter.
        </h1>
      </div>
      
      {/* Aksen Teks Editorial */}
      <p className="text-brand-orange mt-6 text-[10px] tracking-[0.3em] uppercase font-semibold animate-pulse">
        Command Your Workspace
      </p>
      
      {/* Garis Loading Minimalis */}
      <div className="w-32 h-[1px] bg-white/20 mt-8 overflow-hidden">
        <div className="h-full bg-brand-orange w-full origin-left animate-[scale-x_1.5s_ease-in-out]"></div>
      </div>
    </div>
  );
}