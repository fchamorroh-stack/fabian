
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { PRODUCTS } from '../constants';

const CoffeeAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', text: string}[]>([
    { role: 'assistant', text: '¡Hola! Soy el asistente de Tengu Roastery. ¿Buscas algún perfil de sabor en particular o necesitas ayuda para elegir tu café?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const productContext = JSON.stringify(PRODUCTS.map(p => ({
        nombre: p.name,
        origen: p.origin,
        perfil: p.profile,
        notas: p.notes,
        precios: p.prices
      })));

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMessage,
        config: {
          systemInstruction: `Eres un sommelier de café experto para la marca "Tengu Roastery". 
          Tu objetivo es ayudar al cliente a elegir entre estos cafés: ${productContext}.
          Contamos con formatos de 1kg, 500g y 250g.
          Responde de forma amable, minimalista y sofisticada. Siempre en español.
          Si te preguntan algo no relacionado con café, redirige gentilmente la conversación a Tengu Roastery.
          Menciona las notas de cata para convencer al cliente.`
        }
      });

      const aiText = response.text || "Lo siento, tuve un pequeño problema al procesar tu solicitud. ¿Podrías repetirla?";
      setMessages(prev => [...prev, { role: 'assistant', text: aiText }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', text: "Lo siento, mi conexión con los granos de café se ha interrumpido momentáneamente." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#3d2b1f] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-[60]"
        aria-label={isOpen ? "Cerrar chat" : "Abrir chat"}
      >
        {isOpen ? (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>

      {isOpen && (
        <div className="fixed inset-0 md:inset-auto md:bottom-28 md:right-8 md:w-[400px] md:h-[600px] bg-white z-[70] shadow-2xl md:rounded-3xl flex flex-col overflow-hidden animate-fade-in-up">
          {/* Header */}
          <div className="bg-[#3d2b1f] p-6 text-white flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold">AI</span>
              </div>
              <h3 className="font-serif text-lg">Tengu Assistant</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-2xl" aria-label="Cerrar ventana">&times;</button>
          </div>

          {/* Chat area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-stone-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                  m.role === 'user' ? 'bg-[#3d2b1f] text-white rounded-tr-none' : 'bg-white border border-stone-200 text-stone-800 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-stone-200 p-4 rounded-2xl rounded-tl-none animate-pulse text-xs text-stone-400">
                  Tostando respuesta...
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-stone-100 bg-white">
            <div className="flex space-x-2">
              <input 
                type="text" 
                placeholder="Pregúntame por un café..."
                className="flex-1 bg-stone-100 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#3d2b1f]/20 outline-none"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button 
                onClick={handleSend}
                className="p-3 bg-[#3d2b1f] text-white rounded-xl hover:bg-stone-800 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CoffeeAssistant;
