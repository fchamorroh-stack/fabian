
import React from 'react';

const Wholesale: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="w-full lg:w-1/2 space-y-8 order-2 lg:order-1">
          <div className="space-y-4">
            <span className="text-[#3d2b1f] font-bold tracking-[0.4em] uppercase text-xs italic">Partnership de Especialidad</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-900 leading-tight">
              Tengu en tu <br />
              <span className="italic">barra o restaurante.</span>
            </h2>
            <p className="text-stone-600 font-light text-lg leading-relaxed">
              Tostamos para quienes valoran la excelencia en cada taza. Ofrecemos suministro constante de granos frescos, asesoría técnica en extracción y capacitación para tu equipo de baristas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h4 className="font-serif text-xl text-stone-900">Suministro Mayorista</h4>
              <p className="text-stone-500 text-sm font-light">Acceso a perfiles consistentes y micro-lotes exclusivos para tu negocio con despacho prioritario.</p>
            </div>
            <div className="space-y-3">
              <h4 className="font-serif text-xl text-stone-900">Capacitación</h4>
              <p className="text-stone-500 text-sm font-light">Asesoramos a tu equipo para lograr la mejor versión de cada café según el equipamiento que utilices.</p>
            </div>
          </div>

          <div className="bg-stone-50 p-8 rounded-3xl border border-stone-100">
            <h3 className="text-xl font-serif mb-6">Solicita Catálogo Mayorista</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Nombre de tu Negocio" className="w-full px-5 py-3 rounded-xl bg-white border border-stone-200 text-sm outline-none focus:border-[#3d2b1f]" />
                <input type="text" placeholder="Tu Nombre" className="w-full px-5 py-3 rounded-xl bg-white border border-stone-200 text-sm outline-none focus:border-[#3d2b1f]" />
              </div>
              <input type="email" placeholder="Email de Contacto" className="w-full px-5 py-3 rounded-xl bg-white border border-stone-200 text-sm outline-none focus:border-[#3d2b1f]" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="tel" placeholder="Teléfono" className="w-full px-5 py-3 rounded-xl bg-white border border-stone-200 text-sm outline-none focus:border-[#3d2b1f]" />
                <input type="text" placeholder="Ciudad / Ubicación" className="w-full px-5 py-3 rounded-xl bg-white border border-stone-200 text-sm outline-none focus:border-[#3d2b1f]" />
              </div>
              <button className="w-full py-4 bg-[#3d2b1f] text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-stone-800 transition-all">
                SOLICITAR INFORMACIÓN
              </button>
            </form>
          </div>
        </div>

        <div className="w-full lg:w-1/2 order-1 lg:order-2">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=1000&auto=format&fit=crop" 
              alt="Cafetería profesional con barista" 
              className="rounded-[3rem] shadow-2xl w-full object-cover aspect-[4/5]"
            />
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl hidden md:block border border-stone-50">
              <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-1 italic">Aliados de Confianza</p>
              <p className="text-xl font-serif italic text-stone-900">Entregando calidad diaria en toda la Región Metropolitana.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wholesale;
