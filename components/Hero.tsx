
import React from 'react';

const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2000&auto=format&fit=crop" 
          alt="Granos de café de especialidad recién tostados" 
          className="w-full h-full object-cover scale-105 animate-subtle-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-[#faf9f6]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl animate-fade-in-up">
        <span className="inline-block text-stone-200 text-[10px] md:text-xs font-bold tracking-[0.5em] uppercase mb-6 border-b border-white/20 pb-2">
          Santiago, Chile • Especialistas en Origen
        </span>
        <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif text-white leading-[0.9] mb-10">
          La Claridad del <br />
          <span className="italic text-[#c5a17a]">Tueste Ligero.</span>
        </h1>
        <p className="text-stone-100 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed opacity-95">
          Resaltamos la complejidad y el perfil floral de cada grano. 
          Nuestros tuestes medio-claros preservan el alma y el origen de la cosecha.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <a 
            href="#products" 
            onClick={(e) => scrollToSection(e, 'products')}
            className="w-full sm:w-auto px-12 py-5 bg-[#3d2b1f] hover:bg-stone-800 text-white rounded-full font-bold tracking-[0.2em] transition-all duration-300 transform hover:-translate-y-1 shadow-2xl shadow-black/40 text-[11px]"
          >
            VER PRODUCTOS
          </a>
          <a 
            href="#about" 
            onClick={(e) => scrollToSection(e, 'about')}
            className="w-full sm:w-auto px-12 py-5 bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white hover:text-[#3d2b1f] text-white rounded-full font-bold tracking-[0.2em] transition-all duration-300 text-[11px]"
          >
            NUESTRA FILOSOFÍA
          </a>
        </div>
      </div>

      {/* Aesthetic Accents */}
      <div className="absolute left-10 bottom-10 hidden lg:block animate-fade-in">
        <p className="text-white/40 text-[9px] uppercase tracking-[0.4em] rotate-90 origin-left font-bold">
          Light-Medium Roasts • 2025
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4">
        <div className="w-px h-16 bg-gradient-to-b from-white to-transparent opacity-40 animate-pulse"></div>
      </div>

      <style>{`
        @keyframes subtle-zoom {
          from { transform: scale(1.05); }
          to { transform: scale(1.1); }
        }
        .animate-subtle-zoom {
          animation: subtle-zoom 20s infinite alternate ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Hero;
