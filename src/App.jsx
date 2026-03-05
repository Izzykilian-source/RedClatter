// src/App.jsx
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Information from './components/Information';
import Shop from './components/Shop';
import Testimonials from './components/Testimonials';
import Team from './components/Team';
import Blog from './components/Blog';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Loader from './components/Loader'; // Memanggil layar loading eksklusif kita
import { CartProvider } from './context/CartContext'; // Membungkus aplikasi dengan Context

function App() {
  return (
    // Membungkus seluruh aplikasi dengan CartProvider agar semua komponen bisa mengakses state keranjang tanpa perlu oper-oper props
    <CartProvider>
      <div className="relative w-full min-h-screen font-sans bg-brand-neutral text-brand-charcoal selection:bg-brand-orange selection:text-white">
        
        {/* Splash Screen Loader */}
        <Loader />
        
        {/* Navbar sekarang langsung memanggil fungsi openCart dari dalam komponennya sendiri */}
        <Navbar />
        
        <main>
          <Hero />
          <About />
          <Information />
          
          {/* Shop sekarang langsung memanggil fungsi addToCart dari dalam komponennya sendiri */}
          <Shop /> 
          
          <Testimonials />
          <Team />
          <Blog />
          <Newsletter />
        </main>
        
        <Footer />
        
        {/* CartDrawer juga sekarang mendengarkan state isCartOpen langsung dari Context */}
        <CartDrawer />
      </div>
    </CartProvider>
  );
}

export default App;