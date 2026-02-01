export interface Category {
  id: string;
  name: string;
  icon: string;
  image?: string;
}

export interface Food {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isFeatured?: boolean;
  prepTime?: string;
}

export interface CartItem {
  id: string;
  food: Food;
  quantity: number;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  discount: string;
  code?: string;
  image?: string;
}
