// src/components/Shop.jsx
import { useState } from 'react';
import { useCart } from '../context/CartContext';

// 1. IMPORT GAMBAR LOKAL DI SINI
import deskmatImg from '../assets/deskmat.jpg';

const DUMMY_PRODUCTS = [
  { id: 1, name: "The Victory Planner 2024", category: "Planners", price: 350000, image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=400&q=80" },
  { id: 2, name: "Executive Brass Pen", category: "Writing", price: 220000, image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=400&q=80" },
  
  // 2. GUNAKAN VARIABEL GAMBAR (tanpa tanda kutip)
  { id: 3, name: "Leather Desk Mat", category: "Accessories", price: 450000, image: deskmatImg },
];

// Helper untuk format Rupiah
export const formatRupiah = (number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
};

export default function Shop() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { addToCart } = useCart(); 

  const handleAddToCart = (product) => {
    addToCart(product);
    setSelectedProduct(null); 
  };

  return (
    <section id="shop" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-4xl font-bold mb-12 text-center text-brand-charcoal">Curated Collection</h2>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {DUMMY_PRODUCTS.map(product => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative h-96 mb-6 overflow-hidden bg-gray-50 border border-gray-100">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                
                <div className="absolute inset-0 bg-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8 backdrop-blur-[2px]">
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="bg-brand-charcoal text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-brand-orange transition-all"
                  >
                    Quick View
                  </button>
                </div>
              </div>
              <div className="text-center">
                <h3 className="font-serif text-xl font-bold text-brand-charcoal">{product.name}</h3>
                <p className="text-brand-orange font-medium mt-2">{formatRupiah(product.price)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Quick View */}
        {selectedProduct && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-white p-8 max-w-4xl w-full grid md:grid-cols-2 gap-12 relative shadow-2xl">
              <button onClick={() => setSelectedProduct(null)} className="absolute top-6 right-6 text-3xl text-gray-400 hover:text-brand-charcoal transition-colors">&times;</button>
              
              <div className="h-96 bg-gray-50 border border-gray-100">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex flex-col justify-center">
                <h3 className="font-serif text-3xl font-bold text-brand-charcoal mb-4">{selectedProduct.name}</h3>
                <p className="text-2xl text-brand-orange font-medium mb-6">{formatRupiah(selectedProduct.price)}</p>
                <p className="text-gray-500 mb-10 font-light leading-relaxed text-sm">
                  Didesain khusus untuk wanita modern. Material premium dengan sentuhan akhir yang sempurna, merepresentasikan kepercayaan diri dan profesionalisme di setiap detailnya.
                </p>
                
                <button 
                  onClick={() => handleAddToCart(selectedProduct)}
                  className="bg-brand-charcoal text-white py-4 w-full tracking-widest uppercase text-sm font-medium hover:bg-brand-orange transition-all duration-300"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}