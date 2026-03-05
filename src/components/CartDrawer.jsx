// src/components/CartDrawer.jsx
import { useCart } from '../context/CartContext';
import { formatRupiah } from './Shop';

export default function CartDrawer() {
  const { cartItems, isCartOpen, closeCart, updateQuantity, removeFromCart, cartTotal } = useCart();

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    let text = "Halo Admin Red Clatter, saya ingin memesan produk berikut:\n\n";
    cartItems.forEach((item, index) => {
      text += `${index + 1}. ${item.name}\n`;
      text += `   Jumlah: ${item.quantity} x ${formatRupiah(item.price)}\n`;
      text += `   Sub: ${formatRupiah(item.price * item.quantity)}\n\n`;
    });

    text += `*Total Belanja: ${formatRupiah(cartTotal)}*\n\n`;
    text += "Mohon informasikan ongkos kirim dan nomor rekening pembayarannya. Terima kasih!";

    const encodedText = encodeURIComponent(text);
    const adminWhatsApp = "6281234567890"; 
    window.open(`https://wa.me/${adminWhatsApp}?text=${encodedText}`, '_blank');
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-brand-charcoal/80 backdrop-blur-sm z-[70] transition-opacity duration-500 ${isCartOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={closeCart}
      ></div>

      <div className={`fixed top-0 right-0 w-full md:w-[450px] h-full bg-white z-[80] shadow-2xl transform transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] flex flex-col ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        <div className="flex justify-between items-center p-8 border-b border-gray-100">
          <h3 className="font-serif text-2xl font-bold text-brand-charcoal">Your Collection</h3>
          <button onClick={closeCart} className="text-gray-400 hover:text-brand-charcoal text-3xl transition-colors">
            &times;
          </button>
        </div>

        <div className="flex-1 p-8 overflow-y-auto bg-brand-neutral/30">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-gray-400">
              <p className="font-serif text-xl mb-4 italic">Your cart is empty.</p>
              <button onClick={closeCart} className="text-brand-orange underline tracking-wide text-sm hover:text-brand-charcoal transition-colors">Continue Shopping</button>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="flex gap-6 mb-8 bg-white p-4 border border-gray-50 shadow-sm relative group">
                
                {/* TOMBOL HAPUS (Ikon Trash) */}
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors"
                  aria-label="Remove item"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                  </svg>
                </button>

                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover border border-gray-100" />
                
                <div className="flex-1 flex flex-col justify-between pr-6">
                  <div>
                    <h4 className="font-serif font-bold text-brand-charcoal text-lg leading-tight pr-4">{item.name}</h4>
                    <p className="text-brand-orange text-sm font-medium mt-1">{formatRupiah(item.price)}</p>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-4 border border-gray-200 w-max px-3 py-1">
                    <button onClick={() => updateQuantity(item.id, -1)} className="text-gray-500 hover:text-black focus:outline-none">-</button>
                    <span className="text-sm w-4 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="text-gray-500 hover:text-black focus:outline-none">+</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-8 border-t border-gray-100 bg-white shadow-[0_-10px_40px_rgba(0,0,0,0.03)]">
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-500 font-light tracking-wide">Subtotal</span>
              <span className="font-serif text-2xl font-bold text-brand-charcoal">{formatRupiah(cartTotal)}</span>
            </div>
            <p className="text-xs text-gray-400 mb-6 font-light">Pajak dan pengiriman akan dihitung oleh admin.</p>
            
            <button 
              onClick={handleCheckout}
              className="w-full bg-brand-charcoal text-white py-5 tracking-widest uppercase text-sm hover:bg-brand-orange transition-all duration-300"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}