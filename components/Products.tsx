
import React, { useState } from 'react';
import { PRODUCTS } from '../constants';
import { Product, ProductPrices, GrindType } from '../types';
import GeneratedImage from './GeneratedImage';

interface ProductsProps {
  onAddToCart: (product: Product, weight: string, grind: GrindType) => void;
  onOpenDetail: (product: Product) => void;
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

const ProductCard: React.FC<{ 
  product: Product; 
  onAddToCart: (w: string, g: GrindType) => void;
  onOpenDetail: () => void;
}> = ({ product, onAddToCart, onOpenDetail }) => {
  const [selectedWeight, setSelectedWeight] = useState<keyof ProductPrices>('250g');
  const [selectedGrind, setSelectedGrind] = useState<GrindType>('En Grano');

  const weights: (keyof ProductPrices)[] = ['250g', '500g', '1kg'];

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full border border-stone-100">
      <div 
        className="h-64 overflow-hidden relative cursor-pointer"
        onClick={onOpenDetail}
      >
        <GeneratedImage 
          prompt={product.imagePrompt} 
          fallback={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/10 transition-colors flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 bg-white/90 backdrop-blur-sm text-[#3d2b1f] text-[10px] font-bold px-4 py-2 rounded-full uppercase tracking-widest transition-all translate-y-4 group-hover:translate-y-0">
            Ver Detalle
          </span>
        </div>
        <div className={`absolute top-4 right-4 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-sm ${
          product.profile === 'Espresso' ? 'bg-[#3d2b1f] text-white' : 'bg-white text-[#3d2b1f]'
        }`}>
          {product.profile}
        </div>
      </div>

      <div className="p-8 flex-1 flex flex-col">
        <div className="mb-4 text-left">
          <div className="flex justify-between items-start mb-1">
            <p className="text-[#3d2b1f] text-[10px] font-bold tracking-widest uppercase">{product.origin}</p>
          </div>
          <h3 className="text-2xl font-serif text-stone-900 leading-tight">{product.name}</h3>
        </div>

        <div className="flex-1 space-y-4">
          <div className="bg-stone-50 p-4 rounded-2xl text-left">
            <p className="text-[9px] uppercase tracking-widest text-stone-400 font-bold mb-1">Notas</p>
            <p className="text-stone-700 text-xs font-medium leading-snug line-clamp-2">{product.notes}</p>
          </div>

          <div className="space-y-3">
            <div className="flex flex-col space-y-2">
              <p className="text-[9px] uppercase tracking-widest text-stone-400 font-bold">Formato</p>
              <div className="flex bg-stone-100 p-1 rounded-xl">
                {weights.map((w) => (
                  <button
                    key={w}
                    onClick={() => setSelectedWeight(w)}
                    className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg transition-all ${
                      selectedWeight === w ? 'bg-white text-[#3d2b1f] shadow-sm' : 'text-stone-400 hover:text-stone-600'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col space-y-2">
              <p className="text-[9px] uppercase tracking-widest text-stone-400 font-bold">Molienda</p>
              <select 
                value={selectedGrind}
                onChange={(e) => setSelectedGrind(e.target.value as GrindType)}
                className="w-full p-2.5 bg-stone-100 border-none rounded-xl text-[10px] font-bold outline-none focus:ring-1 focus:ring-[#3d2b1f] cursor-pointer"
              >
                {GRIND_OPTIONS.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-stone-100 flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-serif text-stone-900">
              ${product.prices[selectedWeight].toLocaleString('es-CL')}
            </span>
          </div>
          <button 
            onClick={() => onAddToCart(selectedWeight, selectedGrind)}
            className="w-full py-3 bg-[#3d2b1f] text-white text-xs font-bold rounded-xl hover:bg-stone-800 transition-all transform active:scale-95 shadow-lg shadow-[#3d2b1f]/10"
          >
            Añadir al Carrito
          </button>
        </div>
      </div>
    </div>
  );
};

const Products: React.FC<ProductsProps> = ({ onAddToCart, onOpenDetail }) => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20 space-y-6">
        <span className="text-[#3d2b1f] font-bold tracking-[0.4em] uppercase text-xs">Cosechas 2025</span>
        <h2 className="text-4xl md:text-6xl font-serif text-stone-900">Nuestros Cafés</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
        {PRODUCTS.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={(w, g) => onAddToCart(product, w, g)}
            onOpenDetail={() => onOpenDetail(product)}
          />
        ))}
      </div>
    </div>
  );
};

export default Products;
