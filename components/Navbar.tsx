
import React from 'react';
import { NAV_ITEMS } from '../constants';

interface NavbarProps {
  scrolled: boolean;
  isMenuOpen: boolean;
  setIsMenuOpen: (val: boolean) => void;
  cartCount: number;
  onCartClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled, isMenuOpen, setIsMenuOpen, cartCount, onCartClick }) => {
  
  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
      if (href === '#home') {
        window.history.pushState("", document.title, window.location.pathname + window.location.search);
      } else {
        window.history.pushState(null, "", href);
      }
    } else if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo Section */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center space-x-3 group"
        >
          <div className={`relative w-12 h-12 flex items-center justify-center transition-all duration-300 ${scrolled ? 'scale-90' : 'scale-100'}`}>
            {/* Logo de Beagle Estilizado */}
            <svg viewBox="0 0 100 100" className={`w-full h-full transition-colors duration-300 ${scrolled ? 'text-[#3d2b1f]' : 'text-white'}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M50 20 C 35 20, 25 35, 25 50 C 25 65, 35 80, 50 80 C 65 80, 75 65, 75 50 C 75 35, 65 20, 50 20 Z" />
              <path d="M30 40 Q 20 45, 20 60 Q 20 75, 35 70" />
              <path d="M70 40 Q 80 45, 80 60 Q 80 75, 65 70" />
              <circle cx="40" cy="45" r="2" fill="currentColor" />
              <circle cx="60" cy="45" r="2" fill="currentColor" />
              <path d="M45 55 Q 50 60, 55 55" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className={`text-xl font-serif font-black tracking-tighter leading-none transition-colors ${
              scrolled ? 'text-[#3d2b1f]' : 'text-white'
            }`}>TENGU ROASTERY</span>
            <span className={`text-[8px] font-bold tracking-[0.3em] uppercase transition-colors ${
              scrolled ? 'text-stone-400' : 'text-stone-300'
            }`}>CAFÉ DE ESPECIALIDAD</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`text-[10px] font-bold tracking-[0.2em] uppercase transition-all hover:opacity-60 ${
                scrolled ? 'text-stone-800' : 'text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
          
          <button 
            onClick={onCartClick}
            className={`relative p-2 group transition-all`}
          >
            <svg className={`w-5 h-5 ${scrolled ? 'text-stone-800' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#3d2b1f] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href="#products"
            onClick={(e) => handleNavClick(e, '#products')}
            className={`px-7 py-2.5 rounded-full text-[10px] font-bold tracking-[0.2em] transition-all shadow-lg ${
              scrolled 
                ? 'bg-[#3d2b1f] text-white hover:bg-stone-800' 
                : 'bg-white text-[#3d2b1f] hover:bg-stone-100'
            }`}
          >
            COMPRAR CAFÉ
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center space-x-4 md:hidden">
          <button onClick={onCartClick} className="relative p-2">
            <svg className={`w-6 h-6 ${scrolled ? 'text-stone-800' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#3d2b1f] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2"
          >
            <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''} ${scrolled ? 'bg-stone-800' : 'bg-white'}`}></span>
              <span className={`block w-4 h-0.5 transition-all ${isMenuOpen ? 'opacity-0' : 'opacity-100'} ${scrolled ? 'bg-stone-800' : 'bg-white'}`}></span>
              <span className={`block w-6 h-0.5 transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''} ${scrolled ? 'bg-stone-800' : 'bg-white'}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-[#1a1a1a] z-40 flex flex-col items-center justify-center space-y-10 transition-all duration-700 ${
        isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={(e) => handleNavClick(e, item.href)}
            className="text-4xl font-serif text-stone-100 hover:text-[#c5a17a] transition-colors italic"
          >
            {item.label}
          </a>
        ))}
        <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8 text-white text-5xl font-light">&times;</button>
      </div>
    </nav>
  );
};

export default Navbar;
