
import React from 'react';
import { CartItem, SubscriptionBagSelection } from '../types';
import { PRODUCTS } from '../constants';

interface CartOverlayProps {
  items: CartItem[];
  onClose: () => void;
  onRemove: (idx: number) => void;
  onCheckout: () => void;
}

const CartOverlay: React.FC<CartOverlayProps> = ({ items, onClose, onRemove, onCheckout }) => {
  const total = items.reduce((acc, item) => acc + item.price, 0);

  const renderSubscriptionDetails = (selections: SubscriptionBagSelection[]) => {
    return (
      <div className="space-y-2 mt-2 bg-stone-50 p-3 rounded-lg border border-stone-100">
        <p className="text-[9px] text-stone-500 font-bold uppercase tracking-tighter mb-1 italic">Detalle de tu mezcla:</p>
        {selections.map((sel, idx) => {
          const product = PRODUCTS.find(p => p.id === sel.coffeeId);
          return (
            <div key={idx} className="flex justify-between text-[10px] leading-relaxed">
              <span className="text-stone-700 font-medium">Bolsa {idx + 1}: {product?.name}</span>
              <span className="text-stone-400 uppercase tracking-tighter ml-2">{sel.grindType}</span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[80] flex justify-end">
      <div className="absolute inset-0 bg-stone-900/20 backdrop-blur-[2px]" onClick={onClose}></div>
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
        <div className="p-8 border-b border-stone-100 flex justify-between items-center">
          <h2 className="text-2xl font-serif italic text-stone-900">Tu Carrito</h2>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-900 text-3xl">&times;</button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {items.length === 0 ? (
            <p className="text-stone-400 font-light italic text-center py-20">Tu carrito está vacío.</p>
          ) : (
            items.map((item, i) => (
              <div key={i} className="group relative flex justify-between items-start animate-fade-in-up">
                <div className="space-y-1 pr-4 w-full">
                  <h4 className="font-bold text-stone-800 leading-tight">{item.name}</h4>
                  <div className="flex items-center space-x-2">
                    <p className="text-[10px] text-stone-500 uppercase tracking-widest">
                      {item.type === 'subscription' ? 'Mensual' : `Formato ${item.weight}`}
                    </p>
                    {item.type === 'product' && item.grindType && (
                       <p className="text-[10px] text-stone-400 font-bold uppercase">• {item.grindType}</p>
                    )}
                  </div>
                  
                  {item.type === 'subscription' && item.preferences?.selections && 
                    renderSubscriptionDetails(item.preferences.selections)
                  }
                </div>
                <div className="text-right shrink-0">
                  <p className="font-serif text-lg">${item.price.toLocaleString('es-CL')}</p>
                  <button 
                    onClick={() => onRemove(i)}
                    className="text-[10px] text-red-400 uppercase font-bold hover:underline"
                  >
                    Quitar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-8 bg-stone-50 border-t border-stone-100">
            <div className="flex justify-between items-end mb-8">
              <span className="text-stone-400 text-xs font-bold uppercase tracking-widest">Total Estimado</span>
              <span className="text-3xl font-serif text-stone-900">${total.toLocaleString('es-CL')}</span>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full py-5 bg-[#3d2b1f] text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-stone-800 transition-all shadow-xl shadow-[#3d2b1f]/10"
            >
              Finalizar Pedido
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartOverlay;
