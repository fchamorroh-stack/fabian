
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-12">
          <div className="space-y-6">
            <span className="text-[#3d2b1f] font-bold tracking-[0.3em] uppercase text-sm">Conversemos</span>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 leading-tight">
              ¿Tienes dudas sobre <br /> un café?
            </h2>
            <p className="text-stone-600 font-light text-lg">
              Si quieres asesoría para elegir el grano ideal para tu método de preparación, o quieres hablar de café, escríbenos.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center space-x-6 group cursor-pointer">
              <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center group-hover:bg-green-100 transition-colors">
                <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.438 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884 0 2.225.569 4.471 1.75 6.326l-.999 3.648 3.738-.975zm11.387-7.464c-.301-.15-1.779-.879-2.053-.979-.275-.1-.475-.15-.675.15-.199.299-.775.979-.95 1.178-.175.199-.35.224-.65.075-.3-.15-1.265-.467-2.41-1.485-.89-.795-1.49-1.778-1.665-2.078-.175-.3-.019-.462.131-.611.135-.134.3-.349.45-.524.15-.175.2-.299.3-.499.1-.2.05-.374-.025-.524-.075-.15-.675-1.625-.925-2.224-.244-.594-.511-.513-.7-.523l-.599-.009c-.211 0-.555.08-.846.39-.291.31-1.112 1.088-1.112 2.651s1.137 3.076 1.293 3.286c.157.21 2.238 3.417 5.423 4.793.757.328 1.348.523 1.808.669.76.241 1.452.207 2.001.125.612-.092 1.779-.726 2.029-1.428.25-.701.25-1.301.175-1.428-.075-.127-.275-.201-.575-.351z"/></svg>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-400 font-bold">Escríbenos por WhatsApp</p>
                <a href="https://wa.me/56950013366" target="_blank" rel="noreferrer" className="text-xl font-medium text-stone-900 hover:text-green-600 transition-colors">+56 9 5001 3366</a>
              </div>
            </div>

            <div className="flex items-center space-x-6 group cursor-pointer">
              <div className="w-14 h-14 bg-rose-50 rounded-full flex items-center justify-center group-hover:bg-rose-100 transition-colors">
                <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-400 font-bold">Envíanos un correo</p>
                <a href="mailto:tenguroastery@gmail.com" className="text-xl font-medium text-stone-900 hover:text-rose-600 transition-colors">tenguroastery@gmail.com</a>
              </div>
            </div>

            <div className="flex items-center space-x-6 group cursor-pointer">
              <div className="w-14 h-14 bg-purple-50 rounded-full flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth="2"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-400 font-bold">Instagram</p>
                <a href="https://instagram.com/tenguroastery" target="_blank" rel="noreferrer" className="text-xl font-medium text-stone-900 hover:text-purple-600 transition-colors">@tenguroastery</a>
              </div>
            </div>
          </div>
        </div>

        <div>
          <form className="grid grid-cols-1 gap-6 bg-[#faf9f6] p-10 rounded-3xl">
            <h3 className="text-2xl font-serif text-stone-900">Mensaje Directo</h3>
            <input 
              type="text" 
              placeholder="Tu Nombre" 
              className="w-full px-6 py-4 rounded-2xl border-none bg-white focus:ring-2 focus:ring-[#3d2b1f]/20 outline-none shadow-sm"
            />
            <input 
              type="email" 
              placeholder="Correo Electrónico" 
              className="w-full px-6 py-4 rounded-2xl border-none bg-white focus:ring-2 focus:ring-[#3d2b1f]/20 outline-none shadow-sm"
            />
            <textarea 
              placeholder="¿Cómo podemos ayudarte?" 
              rows={4}
              className="w-full px-6 py-4 rounded-2xl border-none bg-white focus:ring-2 focus:ring-[#3d2b1f]/20 outline-none shadow-sm resize-none"
            ></textarea>
            <button className="w-full py-5 bg-stone-900 text-white rounded-2xl font-bold hover:bg-[#3d2b1f] transition-all transform active:scale-95 shadow-lg shadow-stone-900/10">
              ENVIAR MENSAJE
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
