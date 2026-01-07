
import { GoogleGenAI } from "@google/genai";

// --- CONSTANTES ---
const NAV_ITEMS = [
  { label: 'Inicio', href: '#home' },
  { label: 'Nosotros', href: '#about' },
  { label: 'Productos', href: '#products' },
  { label: 'Suscripción', href: '#subscription' },
  { label: 'Venta a Cafeterías', href: '#wholesale' },
  { label: 'Contacto', href: '#contact' },
];

const PRODUCTS = [
  {
    id: 1,
    name: "Tengu Espresso Blend",
    origin: "Perú",
    notes: "Chocolate, Cacao, Panela, Frutos Secos.",
    prices: { '1kg': 28000, '500g': 21000, '250g': 12900 },
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop",
    imagePrompt: "Professional matte brown coffee bag mockup, TENGU ESPRESSO BLEND, specialty coffee branding, studio lighting.",
    profile: "Espresso"
  },
  {
    id: 4,
    name: "Pink Bourbon",
    origin: "Colombia",
    notes: "Trozos de Frutilla, Azúcar rubia y Cacao.",
    prices: { '1kg': 58900, '500g': 35320, '250g': 21500 },
    image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?q=80&w=800&auto=format&fit=crop",
    imagePrompt: "Vibrant magenta specialty coffee bag, PINK BOURBON COLOMBIA, premium lighting, minimalist label.",
    profile: "Filtrado"
  }
];

const PLANS = [
  { id: 'simple', name: 'Plan Simple', bagsCount: 1, price: 13900 },
  { id: 'duo', name: 'Plan Dúo', bagsCount: 2, price: 25900 }
];

const GRIND_OPTIONS = ['En Grano', 'Espresso', 'V60', 'Chemex', 'Prensa Francesa'];

// --- ESTADO GLOBAL ---
let state = {
  cart: [],
  isCartOpen: false,
  isMenuOpen: false,
  scrolled: false,
  selectedPlanId: 'simple',
  subscriptionSelections: [],
  assistantOpen: false,
  assistantMessages: [{role: 'assistant', text: '¡Hola! Soy el asistente de Tengu Roastery. ¿En qué puedo ayudarte?'}],
  assistantLoading: false
};

// --- UTILIDADES ---
const formatCurrency = (val) => new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(val);

// --- COMPONENTES Y RENDERIZADO ---

function render() {
  renderNavbar();
  renderHero();
  renderAbout();
  renderProducts();
  renderSubscription();
  renderWholesale();
  renderContact();
  renderFooter();
  renderCart();
  renderAssistant();
}

function renderNavbar() {
  const container = document.getElementById('nav-root');
  container.innerHTML = `
    <nav class="fixed top-0 left-0 w-full z-50 transition-all duration-300 ${state.scrolled ? 'bg-white/95 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-5'}">
      <div class="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" class="flex items-center space-x-3">
          <svg viewBox="0 0 100 100" class="w-10 h-10 ${state.scrolled ? 'text-[#3d2b1f]' : 'text-white'}" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M50 20 C 35 20, 25 35, 25 50 C 25 65, 35 80, 50 80 C 65 80, 75 65, 75 50 C 75 35, 65 20, 50 20 Z" />
            <circle cx="40" cy="45" r="2" fill="currentColor" />
            <circle cx="60" cy="45" r="2" fill="currentColor" />
          </svg>
          <div class="flex flex-col">
            <span class="text-xl font-serif font-black tracking-tighter ${state.scrolled ? 'text-[#3d2b1f]' : 'text-white'}">TENGU ROASTERY</span>
          </div>
        </a>
        <div class="hidden md:flex items-center space-x-8">
          ${NAV_ITEMS.map(item => `<a href="${item.href}" class="text-[10px] font-bold tracking-[0.2em] uppercase ${state.scrolled ? 'text-stone-800' : 'text-white'}">${item.label}</a>`).join('')}
          <button id="cart-toggle" class="relative p-2">
            <svg class="w-5 h-5 ${state.scrolled ? 'text-stone-800' : 'text-white'}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" stroke-width="2"/></svg>
            ${state.cart.length > 0 ? `<span class="absolute -top-1 -right-1 bg-[#3d2b1f] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">${state.cart.length}</span>` : ''}
          </button>
        </div>
      </div>
    </nav>
  `;
  document.getElementById('cart-toggle')?.addEventListener('click', () => { state.isCartOpen = true; render(); });
}

function renderHero() {
  const container = document.getElementById('home');
  container.innerHTML = `
    <div class="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2000" class="w-full h-full object-cover animate-subtle-zoom" />
        <div class="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-[#faf9f6]"></div>
      </div>
      <div class="relative z-10 text-center px-6 max-w-5xl animate-fade-in-up">
        <h1 class="text-6xl md:text-9xl font-serif text-white leading-none mb-10">La Claridad del <br/><span class="italic text-[#c5a17a]">Tueste Ligero.</span></h1>
        <p class="text-white/90 text-xl font-light mb-12 max-w-2xl mx-auto">Resaltamos la complejidad de cada grano con tuestes medio-claros artesanales.</p>
        <div class="flex justify-center space-x-4">
          <a href="#products" class="px-12 py-5 bg-[#3d2b1f] text-white rounded-full font-bold uppercase tracking-widest text-xs">Comprar</a>
          <a href="#about" class="px-12 py-5 bg-white/10 backdrop-blur-md border border-white/30 text-white rounded-full font-bold uppercase tracking-widest text-xs">Nosotros</a>
        </div>
      </div>
    </div>
  `;
}

function renderAbout() {
  const container = document.getElementById('about');
  container.innerHTML = `
    <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
      <div class="relative overflow-hidden rounded-[3rem] shadow-2xl">
        <img src="https://images.unsplash.com/photo-1551893478-d726eaf0442c?q=80" class="w-full object-cover aspect-[4/5]" />
      </div>
      <div class="space-y-8">
        <span class="text-[#c5a17a] font-bold uppercase tracking-widest text-xs">Guardia del Sabor</span>
        <h2 class="text-5xl font-serif">Más que tostadores, artesanos.</h2>
        <p class="text-stone-600 text-lg font-light leading-relaxed">Entendemos el tueste como el puente final entre el caficultor y tu taza. Protegemos el alma de cada grano.</p>
      </div>
    </div>
  `;
}

function renderProducts() {
  const container = document.getElementById('products');
  container.innerHTML = `
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center mb-16">
        <h2 class="text-5xl font-serif">Nuestros Cafés</h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        ${PRODUCTS.map(p => `
          <div class="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-stone-100 flex flex-col group">
            <div class="h-64 overflow-hidden relative">
              <img src="${p.image}" class="w-full h-full object-cover" />
              <div class="absolute top-4 right-4 bg-white text-[#3d2b1f] px-3 py-1 rounded-full text-[10px] font-bold uppercase">${p.profile}</div>
            </div>
            <div class="p-8 space-y-6">
              <div>
                <p class="text-[10px] font-bold uppercase tracking-widest text-stone-400">${p.origin}</p>
                <h3 class="text-2xl font-serif">${p.name}</h3>
              </div>
              <div class="bg-stone-50 p-4 rounded-xl text-xs text-stone-600">${p.notes}</div>
              <div class="flex items-center justify-between">
                <span class="text-2xl font-serif">${formatCurrency(p.prices['250g'])}</span>
                <button onclick="handleAddToCart(${p.id}, '250g')" class="bg-[#3d2b1f] text-white px-6 py-3 rounded-xl font-bold text-[10px] uppercase">Añadir</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderSubscription() {
  const container = document.getElementById('subscription');
  const activePlan = PLANS.find(p => p.id === state.selectedPlanId);
  
  container.innerHTML = `
    <div class="max-w-7xl mx-auto px-6 text-center">
      <h2 class="text-4xl font-serif mb-8">Tengu Club: Café Fresco</h2>
      <div class="inline-flex bg-stone-200 p-1 rounded-2xl mb-12">
        ${PLANS.map(p => `
          <button onclick="selectPlan('${p.id}')" class="px-8 py-3 rounded-xl font-bold uppercase text-[10px] ${state.selectedPlanId === p.id ? 'bg-[#3d2b1f] text-white shadow-lg' : 'text-stone-500'}">
            ${p.name}
          </button>
        `).join('')}
      </div>
      <div class="max-w-2xl mx-auto bg-white p-10 rounded-[2.5rem] shadow-sm text-left">
        <div class="flex justify-between items-center mb-8 pb-4 border-b border-stone-100">
           <h3 class="text-xl font-serif">Configura tu Mezcla</h3>
           <span class="text-xs font-bold text-[#3d2b1f]">${state.subscriptionSelections.length} / ${activePlan.bagsCount} Bolsas</span>
        </div>
        <div class="space-y-4 mb-8">
          ${PRODUCTS.map(p => `
            <div class="flex items-center justify-between p-3 border border-stone-100 rounded-xl hover:bg-stone-50">
              <span class="text-sm font-bold">${p.name}</span>
              <button onclick="addSubscriptionBag(${p.id})" class="text-[10px] font-bold uppercase text-[#c5a17a]" ${state.subscriptionSelections.length >= activePlan.bagsCount ? 'disabled opacity-30' : ''}>+ Agregar</button>
            </div>
          `).join('')}
        </div>
        <div class="pt-6 border-t border-stone-100">
          <div class="flex justify-between items-center">
            <span class="text-2xl font-serif">${formatCurrency(activePlan.price)}</span>
            <button onclick="subscribe()" class="bg-[#3d2b1f] text-white px-10 py-4 rounded-xl font-bold text-xs uppercase ${state.subscriptionSelections.length === activePlan.bagsCount ? '' : 'opacity-30 cursor-not-allowed'}" ${state.subscriptionSelections.length === activePlan.bagsCount ? '' : 'disabled'}>Suscribirme</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderWholesale() {
  const container = document.getElementById('wholesale');
  container.innerHTML = `<div class="max-w-7xl mx-auto px-6 text-center">
    <h2 class="text-4xl font-serif">Venta a Cafeterías</h2>
    <p class="text-stone-500 mt-4">¿Quieres Tengu en tu barra? Escríbenos a <span class="text-[#3d2b1f] font-bold">tenguroastery@gmail.com</span></p>
  </div>`;
}

function renderContact() {
  const container = document.getElementById('contact');
  container.innerHTML = `<div class="max-w-3xl mx-auto px-6 text-center">
    <h2 class="text-4xl font-serif mb-6">Conversemos</h2>
    <div class="flex justify-center space-x-6">
      <a href="https://wa.me/56950013366" class="text-green-600 font-bold uppercase tracking-widest text-[10px]">WhatsApp</a>
      <a href="https://instagram.com/tenguroastery" class="text-purple-600 font-bold uppercase tracking-widest text-[10px]">Instagram</a>
    </div>
  </div>`;
}

function renderFooter() {
  const container = document.getElementById('footer-root');
  container.innerHTML = `
    <footer class="bg-[#1a1a1a] text-white py-20 mt-20">
      <div class="max-w-7xl mx-auto px-6 text-center">
        <span class="text-3xl font-serif tracking-tighter">TENGU ROASTERY</span>
        <p class="text-stone-500 mt-4 text-xs uppercase tracking-[0.4em]">© 2025 Santiago, Chile</p>
      </div>
    </footer>
  `;
}

function renderCart() {
  const container = document.getElementById('cart-root');
  if (!state.isCartOpen) {
    container.innerHTML = '';
    return;
  }
  const total = state.cart.reduce((sum, item) => sum + item.price, 0);
  container.innerHTML = `
    <div class="fixed inset-0 z-[100] flex justify-end">
      <div class="absolute inset-0 bg-black/30 backdrop-blur-sm" onclick="closeCart()"></div>
      <div class="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
        <div class="p-8 border-b border-stone-100 flex justify-between items-center">
          <h2 class="text-2xl font-serif italic">Tu Carrito</h2>
          <button onclick="closeCart()" class="text-3xl">&times;</button>
        </div>
        <div class="flex-1 overflow-y-auto p-8 space-y-6">
          ${state.cart.length === 0 ? '<p class="text-stone-400 italic">Carrito vacío.</p>' : 
            state.cart.map((item, i) => `
              <div class="flex justify-between items-start">
                <div>
                  <h4 class="font-bold text-sm">${item.name}</h4>
                  <p class="text-[10px] text-stone-400 uppercase tracking-widest">${item.description}</p>
                </div>
                <div class="text-right">
                  <p class="font-serif">${formatCurrency(item.price)}</p>
                  <button onclick="removeFromCart(${i})" class="text-[9px] text-red-400 uppercase font-bold">Quitar</button>
                </div>
              </div>
            `).join('')
          }
        </div>
        ${state.cart.length > 0 ? `
          <div class="p-8 bg-stone-50 border-t border-stone-100">
            <div class="flex justify-between items-end mb-8">
              <span class="text-xs uppercase font-bold text-stone-400">Total</span>
              <span class="text-3xl font-serif">${formatCurrency(total)}</span>
            </div>
            <button class="w-full py-5 bg-[#3d2b1f] text-white rounded-2xl font-bold uppercase text-xs tracking-widest">Pagar con Webpay</button>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function renderAssistant() {
  const container = document.getElementById('assistant-root');
  container.innerHTML = `
    <button id="ai-toggle" class="fixed bottom-8 right-8 w-16 h-16 bg-[#3d2b1f] text-white rounded-full flex items-center justify-center shadow-2xl z-[60] hover:scale-110 transition-transform">
      ${state.assistantOpen ? '&times;' : '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" stroke-width="2"/></svg>'}
    </button>
    ${state.assistantOpen ? `
      <div class="fixed bottom-28 right-8 w-96 h-[500px] bg-white z-[70] shadow-2xl rounded-3xl flex flex-col overflow-hidden animate-fade-in-up">
        <div class="bg-[#3d2b1f] p-6 text-white font-serif text-lg">Tengu Assistant</div>
        <div id="ai-chat" class="flex-1 overflow-y-auto p-6 space-y-4 bg-stone-50 text-sm">
          ${state.assistantMessages.map(m => `<div class="p-3 rounded-2xl ${m.role === 'user' ? 'bg-[#3d2b1f] text-white ml-auto' : 'bg-white border border-stone-200 text-stone-800 mr-auto'} max-w-[80%]">${m.text}</div>`).join('')}
          ${state.assistantLoading ? '<div class="text-[10px] text-stone-400 italic">Tostando respuesta...</div>' : ''}
        </div>
        <div class="p-4 border-t flex space-x-2">
          <input id="ai-input" type="text" placeholder="¿Qué café me recomiendas?" class="flex-1 bg-stone-100 rounded-xl px-4 py-2 outline-none text-sm"/>
          <button id="ai-send" class="p-2 bg-[#3d2b1f] text-white rounded-xl">Enviar</button>
        </div>
      </div>
    ` : ''}
  `;

  document.getElementById('ai-toggle')?.addEventListener('click', () => { state.assistantOpen = !state.assistantOpen; render(); });
  document.getElementById('ai-send')?.addEventListener('click', handleAssistantMessage);
  document.getElementById('ai-input')?.addEventListener('keypress', (e) => e.key === 'Enter' && handleAssistantMessage());
}

// --- LOGICA DE EVENTOS ---

window.handleAddToCart = (id, weight) => {
  const p = PRODUCTS.find(prod => prod.id === id);
  state.cart.push({
    name: p.name,
    price: p.prices[weight],
    description: `${p.origin} • ${weight}`
  });
  state.isCartOpen = true;
  render();
};

window.removeFromCart = (idx) => {
  state.cart.splice(idx, 1);
  render();
};

window.closeCart = () => {
  state.isCartOpen = false;
  render();
};

window.selectPlan = (id) => {
  state.selectedPlanId = id;
  state.subscriptionSelections = [];
  render();
};

window.addSubscriptionBag = (id) => {
  const plan = PLANS.find(p => p.id === state.selectedPlanId);
  if (state.subscriptionSelections.length < plan.bagsCount) {
    state.subscriptionSelections.push(id);
    render();
  }
};

window.subscribe = () => {
  const plan = PLANS.find(p => p.id === state.selectedPlanId);
  state.cart.push({
    name: `Suscripción ${plan.name}`,
    price: plan.price,
    description: `${plan.bagsCount} bolsas mensuales`
  });
  state.subscriptionSelections = [];
  state.isCartOpen = true;
  render();
};

async function handleAssistantMessage() {
  const input = document.getElementById('ai-input');
  if (!input.value.trim() || state.assistantLoading) return;

  const userText = input.value;
  state.assistantMessages.push({ role: 'user', text: userText });
  state.assistantLoading = true;
  render();

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userText,
      config: {
        systemInstruction: "Eres un experto barista de Tengu Roastery. Ayuda a elegir café de especialidad. Amable, sofisticado y en español."
      }
    });
    state.assistantMessages.push({ role: 'assistant', text: response.text });
  } catch (err) {
    state.assistantMessages.push({ role: 'assistant', text: "Lo siento, tuve un problema con el molino digital." });
  } finally {
    state.assistantLoading = false;
    render();
  }
}

// --- INICIALIZACIÓN ---
window.addEventListener('scroll', () => {
  const isScrolled = window.scrollY > 50;
  if (isScrolled !== state.scrolled) {
    state.scrolled = isScrolled;
    renderNavbar();
  }
});

// Render inicial
render();
