
import React, { useState } from 'react';
import { CartItem, SubscriptionBagSelection } from '../types';
import { PRODUCTS } from '../constants';

interface CheckoutProps {
  cart: CartItem[];
  onClose: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const total = cart.reduce((acc, item) => acc + item.price, 0);
  const neto = Math.round(total / 1.19);
  const iva = total - neto;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulación de Webpay
    setTimeout(() => {
      alert("Redirigiendo a Webpay Plus...");
      window.location.reload(); 
    }, 1000);
  };

  const renderSubscriptionSummary = (selections: SubscriptionBagSelection[]) => {
    return (
      <div className="space-y-1 bg-white p-3 rounded-xl border border-stone-200 mt-2">
        <p className="text-[9px] text-stone-400 font-bold uppercase tracking-widest mb-1 italic">Configuración de mezcla:</p>
        {selections.map((sel, idx) => {
          const product = PRODUCTS.find(p => p.id === sel.coffeeId);
          return (
            <div key={idx} className="flex justify-between text-[10px] leading-tight">
              <span className="text-stone-600 italic">B{idx + 1}: {product?.name}</span>
              <span className="text-stone-500 font-bold uppercase tracking-tighter">{sel.grindType}</span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[100] bg-stone-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[2rem] overflow-hidden flex flex-col md:flex-row shadow-2xl animate-fade-in-up">
        {/* Formulario */}
        <div className="flex-1 p-8 md:p-12 overflow-y-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-serif">Checkout</h2>
            <button onClick={onClose} className="text-stone-400 hover:text-stone-900 text-3xl">&times;</button>
          </div>

          <form onSubmit={handlePay} className="space-y-6">
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-stone-400">Datos Personales</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Nombre" required className="w-full px-5 py-3 rounded-xl bg-stone-50 border border-stone-100 text-sm outline-none focus:border-[#3d2b1f]" />
                <input type="text" placeholder="Apellido" required className="w-full px-5 py-3 rounded-xl bg-stone-50 border border-stone-100 text-sm outline-none focus:border-[#3d2b1f]" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="email" placeholder="Email" required className="w-full px-5 py-3 rounded-xl bg-stone-50 border border-stone-100 text-sm outline-none focus:border-[#3d2b1f]" />
                <input type="tel" placeholder="Teléfono" required className="w-full px-5 py-3 rounded-xl bg-stone-50 border border-stone-100 text-sm outline-none focus:border-[#3d2b1f]" />
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-stone-400">Envío</h4>
              <input type="text" placeholder="Dirección y Número" required className="w-full px-5 py-3 rounded-xl bg-stone-50 border border-stone-100 text-sm outline-none focus:border-[#3d2b1f]" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Comuna" required className="w-full px-5 py-3 rounded-xl bg-stone-50 border border-stone-100 text-sm outline-none focus:border-[#3d2b1f]" />
                <input type="text" placeholder="Ciudad" required className="w-full px-5 py-3 rounded-xl bg-stone-50 border border-stone-100 text-sm outline-none focus:border-[#3d2b1f]" />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-5 bg-[#3d2b1f] text-white rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-stone-800 transition-colors shadow-xl shadow-[#3d2b1f]/20"
            >
              {isSubmitting ? "Cargando Pago..." : "Ir a Webpay Plus"}
            </button>
          </form>
        </div>

        {/* Resumen */}
        <div className="w-full md:w-[380px] bg-stone-50 p-8 md:p-12 flex flex-col border-l border-stone-100">
          <h3 className="text-xl font-serif mb-8 italic">Tu Pedido</h3>
          
          <div className="flex-1 space-y-6 overflow-y-auto pr-2">
            {cart.map((item, i) => (
              <div key={i} className="text-sm border-b border-stone-200 pb-4 last:border-0">
                <div className="flex justify-between font-bold text-stone-800 mb-1">
                  <span>{item.name}</span>
                  <span>${item.price.toLocaleString('es-CL')}</span>
                </div>
                
                {item.type === 'product' && (
                  <div className="flex flex-col text-[10px] text-stone-500 uppercase tracking-tight">
                    <span>Formato: {item.weight}</span>
                    <span className="font-bold text-[#3d2b1f]">Molienda: {item.grindType}</span>
                  </div>
                )}

                {item.type === 'subscription' && item.preferences?.selections && 
                  renderSubscriptionSummary(item.preferences.selections)
                }
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-stone-200 space-y-3">
            <div className="flex justify-between text-sm text-stone-500 font-medium">
              <span>Subtotal Neto</span>
              <span>${neto.toLocaleString('es-CL')}</span>
            </div>
            <div className="flex justify-between text-sm text-stone-500 font-medium">
              <span>IVA (19%)</span>
              <span>${iva.toLocaleString('es-CL')}</span>
            </div>
            <div className="flex justify-between text-xl font-serif text-[#3d2b1f] pt-4 border-t border-stone-200 mt-2">
              <span>Total</span>
              <span>${total.toLocaleString('es-CL')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
