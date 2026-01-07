
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Subscription from './components/Subscription';
import Wholesale from './components/Wholesale';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CoffeeAssistant from './components/CoffeeAssistant';
import Checkout from './components/Checkout';
import CartOverlay from './components/CartOverlay';
import ProductModal from './components/ProductModal';
import { CartItem, Product } from './types';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (item: CartItem) => {
    setCart(prev => [...prev, item]);
    setIsCartOpen(true);
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen relative selection:bg-[#3d2b1f] selection:text-white">
      <Navbar 
        scrolled={scrolled} 
        isMenuOpen={isMenuOpen} 
        setIsMenuOpen={setIsMenuOpen} 
        cartCount={cart.length}
        onCartClick={() => setIsCartOpen(true)}
      />
      
      <main>
        <section id="home"><Hero /></section>
        <section id="about" className="py-20 bg-white"><About /></section>
        <section id="products" className="py-20 bg-[#faf9f6]">
          <Products 
            onOpenDetail={(p) => setSelectedProduct(p)}
            onAddToCart={(p, w, g) => addToCart({
              id: `${p.id}-${w}-${Date.now()}`,
              type: 'product',
              name: p.name,
              price: p.prices[w as any],
              quantity: 1,
              weight: w,
              grindType: g
            })} 
          />
        </section>
        <section id="subscription" className="py-20 bg-stone-100">
          <Subscription onAddToCart={addToCart} />
        </section>
        <section id="wholesale" className="py-20 bg-white border-t border-stone-50">
          <Wholesale />
        </section>
        <section id="contact" className="py-20 bg-[#faf9f6]"><Contact /></section>
      </main>

      <Footer />
      <CoffeeAssistant />

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}

      {isCartOpen && (
        <CartOverlay 
          items={cart} 
          onClose={() => setIsCartOpen(false)} 
          onRemove={removeFromCart}
          onCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
        />
      )}

      {isCheckoutOpen && (
        <Checkout 
          cart={cart} 
          onClose={() => setIsCheckoutOpen(false)} 
        />
      )}
    </div>
  );
};

export default App;
