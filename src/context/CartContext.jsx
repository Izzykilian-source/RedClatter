// src/context/CartContext.jsx
import { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      // Cek apakah barang sudah ada di keranjang
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        // Jika ada, tambah quantity-nya
        return prevItems.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // Jika belum ada, masukkan sebagai barang baru
      return [...prevItems, { ...product, quantity: 1 }];
    });
    openCart(); // Otomatis buka laci keranjang saat sukses menambah barang
  };

  const updateQuantity = (id, amount) => {
    setCartItems((prevItems) => 
      prevItems.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + amount;
          return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 };
        }
        return item;
      })
    );
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter(item => item.id !== id));
  };

  // Menghitung total harga
  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      cartItems, addToCart, updateQuantity, removeFromCart, 
      cartTotal, cartCount, isCartOpen, openCart, closeCart 
    }}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook agar komponen lain gampang memanggil context ini
export const useCart = () => useContext(CartContext);