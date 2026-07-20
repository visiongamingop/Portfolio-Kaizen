export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  description: string;
  details?: string[];
  ingredients?: string[]; // for Skincare/Nutrition
  nutritionFacts?: Record<string, string>; // for Nutrition
  notes?: string; // for Coffee
  materials?: string[]; // for Jewelry
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  brand: string;
  classUspto: string;
  industry: string;
  role: string;
  year: string;
  services: string[];
  problem: string;
  research: string[];
  designProcess: string[];
  colors: { name: string; hex: string }[];
  typography: { fontName: string; usage: string; sample: string }[];
  components: string[];
  wireframes: string[]; // wireframe notes
  finalResult: string;
}

export interface Project {
  id: string;
  title: string;
  brand: string;
  classUspto: string;
  category: string;
  industry: string;
  services: string[];
  tagline: string;
  description: string;
  image: string;
  bgGradient: string;
  accentColor: string;
}
