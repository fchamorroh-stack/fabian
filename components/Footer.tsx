
import React from 'react';
import { NAV_ITEMS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#1a1a1a] font-serif text-xl font-bold">T</span>
              </div>
              <span className="text-2xl font-serif font-bold tracking-tighter">TENGU</span>
            </div>
            <p className="text-stone-400 font-light text-sm leading-relaxed">
              Tostando los mejores granos de especialidad para aquellos que buscan una experiencia sensorial única en cada taza. Basados en Santiago, Chile.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Navegación</h4>
            <ul className="space-y-4">
              {NAV_ITEMS.map(item => (
                <li key={item.label}>
                  <a href={item.href} className="text-stone-400 hover:text-white transition-colors text-sm font-light">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-stone-400 hover:text-white transition-colors text-sm font-light">Términos y Condiciones</a></li>
              <li><a href="#" className="text-stone-400 hover:text-white transition-colors text-sm font-light">Política de Privacidad</a></li>
              <li><a href="#" className="text-stone-400 hover:text-white transition-colors text-sm font-light">Despachos y Devoluciones</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Newsletter</h4>
            <p className="text-stone-400 text-sm mb-6 font-light">Suscríbete para recibir noticias de nuevos orígenes y promociones.</p>
            <form className="flex space-x-2">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 w-full text-sm outline-none focus:border-white/30"
              />
              <button className="bg-white text-[#1a1a1a] px-4 py-2 rounded-lg text-sm font-bold hover:bg-stone-200 transition-colors">
                OK
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-stone-500 text-xs uppercase tracking-widest">
            © {new Date().getFullYear()} Tengu Roastery. Hecho con pasión en Santiago.
          </p>
          <div className="flex space-x-6 text-stone-500 text-sm">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>Transferencia</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
