
import { Product, SubscriptionPlan, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '#home' },
  { label: 'Nosotros', href: '#about' },
  { label: 'Productos', href: '#products' },
  { label: 'Suscripción', href: '#subscription' },
  { label: 'Venta a Cafeterías', href: '#wholesale' },
  { label: 'Contacto', href: '#contact' },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Tengu Espresso Blend",
    origin: "Perú",
    location: "Cooperativa Cafetalera Pangoa, Kaypacha, Perú",
    altitude: "1.600 – 1.700 M.S.N.M",
    variety: "Catuai, Pache",
    process: "Lavado",
    notes: "Chocolate, Cacao, Panela, Frutos Secos.",
    body: "Sedoso",
    acidity: "Cítrica",
    profile: "Espresso",
    harvest: "Marzo – Abril 2025",
    costPer250g: 4634,
    prices: { '1kg': 28000, '500g': 21000, '250g': 12900 },
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop",
    imagePrompt: "Professional high-end coffee bag mockup for 'TENGU ROASTERY'. The bag is deep MATTE BROWN. The label features bold white text 'TENGU ESPRESSO BLEND' and 'PERÚ'. Minimalist design with a white beagle dog logo at the bottom. 'TOSTADO CHILENO' circular stamp on the side. Studio lighting, soft shadows, 4k.",
    description: "Sedoso, dulce y muy versátil. Nuestro Espresso Blend combina cafés peruanos seleccionados para lograr una taza equilibrada, amable y persistente. Perfecto para uso diario, destaca por su suavidad, dulzor natural y excelente desempeño tanto en espresso como en bebidas con leche."
  },
  {
    id: 2,
    name: "Tengu Espresso Beam",
    origin: "Colombia",
    location: "Finca Caldas de Manzanares, Nororiente, Colombia",
    altitude: "1.700 M.S.N.M",
    variety: "Castillo, Caturra",
    process: "Lavado",
    notes: "Caramelo, Chocolate dulce, Frutos secos, Manjar blanco.",
    body: "Medio alto",
    acidity: "Málica",
    profile: "Espresso",
    harvest: "Febrero – Marzo 2025",
    costPer250g: 5308,
    prices: { '1kg': 28900, '500g': 21500, '250g': 13000 },
    image: "https://images.unsplash.com/photo-1510972527921-ce03766a1cf1?q=80&w=800&auto=format&fit=crop",
    imagePrompt: "Professional high-end coffee bag mockup for 'TENGU ROASTERY'. The bag is MATTE CHARCOAL BLACK. The label features bold white text 'TENGU ESPRESSO BEAM' and 'COLOMBIA'. Minimalist design with a white beagle dog logo at the bottom. 'TOSTADO CHILENO' circular stamp on the side. Moody studio lighting, ultra-realistic.",
    description: "Perfil intenso, balanceado y clásico para espresso. Tengu Espresso Beam es un café colombiano diseñado para quienes buscan un espresso estructurado, dulce y consistente. Su perfil resalta notas profundas y reconfortantes, ideal para espresso solo o bebidas con leche."
  },
  {
    id: 3,
    name: "Caldas Manzanares",
    origin: "Colombia",
    location: "Finca Caldas de Manzanares, Nororiente, Colombia",
    altitude: "1.700 M.S.N.M",
    variety: "Castillo",
    process: "Lavado",
    notes: "Caramelo, Chocolate, Almendras, Panela.",
    body: "Medio cremoso",
    acidity: "Cítrica baja",
    profile: "Filtrado",
    harvest: "Febrero – Marzo 2025",
    costPer250g: 5800,
    prices: { '1kg': 30000, '500g': 21500, '250g': 13900 },
    image: "https://images.unsplash.com/photo-1506372023823-741c83b836fe?q=80&w=800&auto=format&fit=crop",
    imagePrompt: "Professional high-end coffee bag mockup for 'TENGU ROASTERY'. The bag is VIBRANT DEEP PURPLE. The label features bold white text 'CALDAS MANZANARES' and 'COLOMBIA'. Minimalist design with a white beagle dog logo at the bottom. Studio lighting, clean aesthetic.",
    description: "Clásico colombiano, limpio y cremoso. Este café representa la esencia del café colombiano lavado. Limpio, balanceado y fácil de disfrutar, es ideal para métodos filtrados, donde sus notas dulces y su acidez controlada se expresan con claridad y elegancia."
  },
  {
    id: 4,
    name: "Pink Bourbon",
    origin: "Colombia",
    location: "Finca la samaria, al Nororiente de Colombia, Colombia",
    altitude: "1.400 M.S.N.M",
    variety: "Pink Bourbon",
    process: "Natural frm. 360hrs",
    notes: "Trozos de Frutilla, Azúcar rubia y Cacao. (Final Dulce)",
    body: "Medio - Alto",
    acidity: "Media - Malica",
    profile: "Filtrado",
    harvest: "Marzo - Abril, 2025",
    costPer250g: 9157,
    prices: { '1kg': 58900, '500g': 35320, '250g': 21500 },
    image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?q=80&w=800&auto=format&fit=crop",
    imagePrompt: "A professional studio mockup of a specialty coffee bag for 'TENGU ROASTERY'. The background of the label is exactly VIBRANT MAGENTA PINK. Large bold white text 'PINK BOURBON' and 'COLOMBIA' in a stencil-like font. Includes specific tasting notes: 'Trozos de Frutilla, Azúcar rubia y Cacao'. Features a white beagle head logo at the bottom and a circular 'TOSTADO CHILENO' seal on the side. Modern, clean, professional product shot.",
    description: "Expresivo, frutal y de alta complejidad. Este Pink Bourbon es un café de carácter vibrante y perfil moderno. Su proceso natural de fermentación prolongada entrega una taza intensamente aromática, con un dulzor marcado de frutilla y cacao, ideal para quienes buscan una experiencia sensorial única."
  },
  {
    id: 5,
    name: "Familia Zambrano",
    origin: "Colombia",
    location: "Finca El Diviso, Huila, Colombia",
    altitude: "1.850 M.S.N.M",
    variety: "Caturra Chiroso",
    process: "Lavado Térmico",
    notes: "Fruta de la pasión, Durazno, Té blanco.",
    body: "Sedoso",
    acidity: "Cítrica brillante",
    profile: "Filtrado",
    harvest: "Enero 2025",
    costPer250g: 7500,
    prices: { '1kg': 45000, '500g': 28000, '250g': 16500 },
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop",
    imagePrompt: "Professional high-end coffee bag mockup for 'TENGU ROASTERY'. The bag is MATTE FOREST GREEN. The label features bold white text 'FAMILIA ZAMBRANO' and 'COLOMBIA'. Minimalist design with a white beagle dog logo at the bottom. Studio lighting.",
    description: "Un café excepcional de la familia Zambrano. Este Caturra Chiroso destaca por su claridad y elegancia, con notas frutales complejas que recuerdan al durazno y la fruta de la pasión."
  }
];

export const PLANS: SubscriptionPlan[] = [
  {
    id: 'simple',
    name: 'Plan Simple',
    quantity: '250g',
    bagsCount: 1,
    frequency: 'Mensual',
    benefits: ['1 Bolsa de 250g', 'Despacho Incluido', 'Acceso a lanzamientos'],
    price: 13900,
    color: '#3d2b1f'
  },
  {
    id: 'duo',
    name: 'Plan Dúo',
    quantity: '500g',
    bagsCount: 2,
    frequency: 'Mensual',
    benefits: ['2 Bolsas de 250g', 'Despacho Incluido', '10% de ahorro total'],
    price: 25900,
    color: '#3d2b1f'
  }
];
