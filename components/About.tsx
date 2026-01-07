
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="order-2 lg:order-1 relative group">
          <div className="overflow-hidden rounded-[2.5rem] shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1551893478-d726eaf0442c?q=80&w=1000&auto=format&fit=crop" 
              alt="Maestro tostador en acción" 
              className="w-full object-cover aspect-[4/5] transition-transform duration-1000 group-hover:scale-105"
            />
          </div>
          {/* Badge decorativo */}
          <div className="absolute -top-6 -right-6 bg-white p-8 rounded-full shadow-xl hidden xl:flex flex-col items-center justify-center border border-stone-50">
            <span className="text-3xl font-serif text-[#3d2b1f] italic">Local</span>
            <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-stone-400">Roastery</span>
          </div>
        </div>
        
        <div className="order-1 lg:order-2 space-y-12">
          <div className="space-y-4">
            <span className="text-[#c5a17a] font-bold tracking-[0.5em] uppercase text-[10px]">Guardia del Sabor</span>
            <h2 className="text-5xl md:text-6xl font-serif text-stone-900 leading-[1.1]">
              Más que tostadores, <br /> 
              <span className="italic text-stone-400">somos artesanos.</span>
            </h2>
          </div>

          <div className="space-y-8 text-stone-600 leading-relaxed font-light text-lg">
            <p>
              En <strong className="font-bold text-stone-900">Tengu Roastery</strong> entendemos que el tueste es el puente final entre el trabajo del caficultor y tu taza. No buscamos imponer un sabor, sino revelar el alma de cada grano.
            </p>
            <p className="italic bg-stone-50 p-6 rounded-2xl border-l-4 border-[#3d2b1f] text-stone-800">
              "Inspirados en el Tengu, protector de las montañas, asumimos la responsabilidad de proteger la calidad y pureza de cada origen que seleccionamos."
            </p>
            <p>
              Utilizamos tecnología de vanguardia y análisis sensorial para asegurar que cada lote cumpla con los estándares más exigentes del café de especialidad.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 pt-10 border-t border-stone-100">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-[#3d2b1f]"></div>
                <h4 className="font-bold text-[10px] uppercase tracking-widest text-stone-400">Trazabilidad</h4>
              </div>
              <p className="text-sm text-stone-600 font-light">Conocemos el nombre del productor y la altitud exacta de cada cosecha.</p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-[#3d2b1f]"></div>
                <h4 className="font-bold text-[10px] uppercase tracking-widest text-stone-400">Frescura</h4>
              </div>
              <p className="text-sm text-stone-600 font-light">Tostamos semanalmente en Santiago para que el café llegue en su punto óptimo.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
