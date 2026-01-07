
import React, { useState, useEffect } from 'react';
import { PLANS, PRODUCTS } from '../constants';
import { SubscriptionPlan, CartItem, GrindType, SubscriptionBagSelection } from '../types';

interface SubscriptionProps {
  onAddToCart: (item: CartItem) => void;
}

const GRIND_OPTIONS: GrindType[] = [
  'En Grano',
  'Espresso',
  'Cafetera Italiana (muy fino)',
  'Aeropress (fino)',
  'V60 (medio fino)',
  'Chemex (medio grueso – cafetera americana)',
  'Prensa Francesa (grueso)'
];

const Subscription: React.FC<SubscriptionProps> = ({ onAddToCart }) => {
  const [activePlanId, setActivePlanId] = useState<string>(PLANS[0].id);
  const [selections, setSelections] = useState<SubscriptionBagSelection[]>([]);

  const activePlan = PLANS.find(p => p.id === activePlanId)!;

  // Resetear selección si cambia el plan y excede el límite
  useEffect(() => {
    if (selections.length > activePlan.bagsCount) {
      setSelections(selections.slice(0, activePlan.bagsCount));
    }
  }, [activePlanId]);

  const addBag = (coffeeId: number) => {
    if (selections.length < activePlan.bagsCount) {
      setSelections([...selections, { coffeeId, grindType: 'En Grano' }]);
    }
  };

  const removeBag = (index: number) => {
    const newSelections = [...selections];
    newSelections.splice(index, 1);
    setSelections(newSelections);
  };

  const updateGrind = (index: number, newGrind: GrindType) => {
    const newSelections = [...selections];
    newSelections[index].grindType = newGrind;
    setSelections(newSelections);
  };

  const handleSubscribe = (plan: SubscriptionPlan) => {
    if (selections.length !== plan.bagsCount) {
      alert(`Por favor selecciona exactamente ${plan.bagsCount} bolsas para el ${plan.name}.`);
      return;
    }

    onAddToCart({
      id: `sub-${plan.id}-${Date.now()}`,
      type: 'subscription',
      name: `Suscripción ${plan.name}`,
      price: plan.price,
      quantity: 1,
      preferences: { selections }
    });
    
    setSelections([]);
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16 space-y-4">
        <span className="text-[#3d2b1f] font-bold tracking-[0.3em] uppercase text-sm">Tengu Club</span>
        <h2 className="text-4xl md:text-5xl font-serif text-stone-900 leading-tight">Café fresco en tu puerta</h2>
        <p className="text-stone-600 max-w-2xl mx-auto font-light">
          Configura tu mezcla ideal. Elige tu café y personaliza el punto de molienda para cada bolsa de tu plan.
        </p>
      </div>

      <div className="flex justify-center mb-12">
        <div className="inline-flex bg-stone-200 p-1 rounded-2xl">
          {PLANS.map(plan => (
            <button
              key={plan.id}
              onClick={() => setActivePlanId(plan.id)}
              className={`px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                activePlanId === plan.id 
                ? 'bg-[#3d2b1f] text-white shadow-lg' 
                : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              {plan.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Paso 1: Selección de Variedad */}
        <div className="w-full lg:w-1/2 bg-white p-8 rounded-3xl shadow-sm space-y-8 border border-stone-200">
          <div className="flex justify-between items-center border-b border-stone-100 pb-4">
            <h3 className="text-2xl font-serif">1. Elige tus Variedades</h3>
            <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest transition-colors ${
              selections.length === activePlan.bagsCount ? 'bg-green-100 text-green-700' : 'bg-[#3d2b1f]/10 text-[#3d2b1f]'
            }`}>
              {selections.length} / {activePlan.bagsCount} Bolsas
            </span>
          </div>
          
          <div className="grid grid-cols-1 gap-3">
            {PRODUCTS.map(product => (
              <div
                key={product.id}
                className="p-4 rounded-xl border border-stone-100 bg-stone-50/50 transition-all flex items-center justify-between group hover:border-stone-300"
              >
                <div className="flex items-center space-x-4">
                  <img src={product.image} className="w-12 h-12 rounded-lg object-cover" alt={product.name} />
                  <div>
                    <p className="text-sm font-bold text-stone-800 leading-tight">{product.name}</p>
                    <p className="text-[10px] text-stone-400 uppercase tracking-tighter">{product.origin} • {product.profile}</p>
                  </div>
                </div>
                <button 
                  onClick={() => addBag(product.id)}
                  disabled={selections.length >= activePlan.bagsCount}
                  className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                    selections.length >= activePlan.bagsCount 
                    ? 'bg-stone-100 text-stone-300 cursor-not-allowed' 
                    : 'bg-[#3d2b1f] text-white hover:bg-stone-800 active:scale-95'
                  }`}
                >
                  Agregar
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Paso 2: Personalización de Molienda por Bolsa */}
        <div className="w-full lg:w-1/2 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-200 min-h-[400px]">
            <h3 className="text-2xl font-serif mb-6 border-b border-stone-100 pb-4">2. Personaliza cada Bolsa</h3>
            
            {selections.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-stone-400 space-y-4">
                <svg className="w-12 h-12 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M12 6v6m0 0v6m0-6h6m-6 0H6" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <p className="text-sm font-light italic">Agrega cafés para configurar sus moliendas</p>
              </div>
            ) : (
              <div className="space-y-4">
                {selections.map((sel, idx) => {
                  const product = PRODUCTS.find(p => p.id === sel.coffeeId)!;
                  return (
                    <div key={idx} className="bg-stone-50 p-4 rounded-2xl border border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in-up">
                      <div className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-[#3d2b1f] text-white rounded-full flex items-center justify-center text-[10px] font-bold">
                          {idx + 1}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-stone-800">{product.name}</p>
                          <p className="text-[9px] text-stone-400 uppercase tracking-tighter">Bolsa 250g</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <select 
                          value={sel.grindType}
                          onChange={(e) => updateGrind(idx, e.target.value as GrindType)}
                          className="bg-white border border-stone-200 rounded-lg px-3 py-1.5 text-[10px] font-bold text-stone-600 outline-none focus:ring-1 focus:ring-[#3d2b1f] cursor-pointer"
                        >
                          {GRIND_OPTIONS.map(g => <option key={g} value={g}>{g}</option>)}
                        </select>
                        <button 
                          onClick={() => removeBag(idx)}
                          className="text-stone-300 hover:text-red-500 transition-colors p-1"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="2" /></svg>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            
            <div className={`mt-10 pt-8 border-t border-stone-100 ${selections.length === activePlan.bagsCount ? 'opacity-100' : 'opacity-50'}`}>
               <div className="flex justify-between items-end mb-6">
                <div>
                  <p className="text-[10px] text-stone-400 uppercase font-bold tracking-[0.2em] mb-1">Resumen del {activePlan.name}</p>
                  <p className="text-2xl font-serif text-stone-900">${activePlan.price.toLocaleString('es-CL')}</p>
                </div>
                <button 
                  onClick={() => handleSubscribe(activePlan)}
                  disabled={selections.length !== activePlan.bagsCount}
                  className={`px-8 py-4 rounded-2xl font-bold uppercase tracking-widest text-xs transition-all ${
                    selections.length === activePlan.bagsCount
                    ? 'bg-[#3d2b1f] text-white hover:bg-stone-800 shadow-xl shadow-[#3d2b1f]/20 active:scale-95'
                    : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                  }`}
                >
                  {selections.length === activePlan.bagsCount ? 'Suscribirme Ahora' : `Faltan ${activePlan.bagsCount - selections.length} bolsas`}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
