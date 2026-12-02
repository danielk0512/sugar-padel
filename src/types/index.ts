export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  category: 'padelbat' | 'padelsko' | 'tilbehoer';
  description: string;
  shortDescription: string;
  image: string;
  images: string[];
  stock: number;
  featured?: boolean;
  rating?: number;
  reviews?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface TrainingType {
  id: string;
  name: string;
  description: string;
  duration: number; // minutes
  price: number;
  maxParticipants: number;
}

export interface Booking {
  id: string;
  trainingTypeId: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  participants: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    zip: string;
  };
  createdAt: string;
}
