
import React from 'react';
import { Product } from '../types';
import GeneratedImage from './GeneratedImage';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md animate-fade-in">
      <div 
        className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[2.5rem] overflow-hidden shadow-2xl relative flex flex-col md:flex-row animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 bg-white/20 hover:bg-white/40 text-stone-800 md:text-white backdrop-blur-md w-10 h-10 rounded-full flex items-center justify-center transition-all"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="2"/></svg>
        </button>

        {/* Imagen */}
        <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
          <GeneratedImage 
            prompt={product.imagePrompt} 
            fallback={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Contenido */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12">
          <div className="mb-8">
            <span className="text-[#3d2b1f] text-[10px] font-bold tracking-[0.3em] uppercase block mb-2">
              {product.origin} • {product.profile}
            </span>
            <h2 className="text-4xl font-serif text-stone-900 leading-tight mb-4">{product.name}</h2>
            <p className="text-stone-600 font-light leading-relaxed text-lg italic border-l-2 border-stone-100 pl-6">
              {product.description}
            </p>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-6 flex items-center">
                <span className="mr-3">Especificaciones Técnicas</span>
                <div className="h-px bg-stone-100 flex-1"></div>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4">
                <SpecItem label="Origen" value={product.origin} />
                <SpecItem label="Ubicación/Finca" value={product.location} />
                <SpecItem label="Altitud" value={product.altitude} />
                <SpecItem label="Variedades" value={product.variety} />
                <SpecItem label="Proceso" value={product.process} />
                <SpecItem label="Notas de cata" value={product.notes} />
                <SpecItem label="Cuerpo" value={product.body} />
                <SpecItem label="Acidez" value={product.acidity} />
                <SpecItem label="Tueste" value={product.profile} />
                <SpecItem label="Cosecha" value={product.harvest} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 -z-10" onClick={onClose}></div>
    </div>
  );
};

const SpecItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex flex-col space-y-1">
    <span className="text-[9px] uppercase font-bold text-stone-300 tracking-widest">{label}</span>
    <span className="text-sm text-stone-700 font-medium">{value}</span>
  </div>
);

export default ProductModal;
