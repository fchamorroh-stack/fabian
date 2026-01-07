
export interface ProductPrices {
  '1kg': number;
  '500g': number;
  '250g': number;
}

export interface Product {
  id: number;
  name: string;
  origin: string;
  location: string;
  altitude: string;
  variety: string;
  process: string;
  notes: string;
  body: string;
  acidity: string;
  profile: 'Espresso' | 'Filtrado';
  harvest: string;
  prices: ProductPrices;
  image: string; // Fallback image
  imagePrompt: string; // Prompt for Gemini Image Generation
  costPer250g: number;
  description: string;
}

export type GrindType = 
  | 'En Grano' 
  | 'Espresso' 
  | 'Cafetera Italiana (muy fino)' 
  | 'Aeropress (fino)' 
  | 'V60 (medio fino)' 
  | 'Chemex (medio grueso – cafetera americana)' 
  | 'Prensa Francesa (grueso)';

export interface SubscriptionBagSelection {
  coffeeId: number;
  grindType: GrindType;
}

export interface SubscriptionPreferences {
  selections: SubscriptionBagSelection[];
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  quantity: string;
  bagsCount: number;
  frequency: string;
  benefits: string[];
  price: number;
  color: string;
}

export interface CartItem {
  id: string;
  type: 'product' | 'subscription';
  name: string;
  price: number;
  quantity: number;
  preferences?: SubscriptionPreferences;
  weight?: string;
  grindType?: GrindType;
}

export interface NavItem {
  label: string;
  href: string;
}
