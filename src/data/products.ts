export interface Product {
  id: number;
  title: string;
  category: string;
  marketMin: number;
  marketMax: number;
  minPrice: number;
  images: string[]; // Массив картинок для карусели
  features: string[];
  availability: string;
  deliveryDays: string;
}

export const products: Product[] = [
  {
    id: 1,
    title: 'iPhone 13 128GB',
    category: 'Apple',
    marketMin: 30000,
    marketMax: 35000,
    minPrice: 24000,
    images: [
      'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=600&q=80'
    ],
    features: ['Новый, запечатанный', 'Гарантия 1 год'],
    availability: 'В наличии на складе',
    deliveryDays: 'Доставка 1-2 дня',
  },
  {
    id: 2,
    title: 'Samsung Galaxy S22',
    category: 'Samsung',
    marketMin: 26000,
    marketMax: 30000,
    minPrice: 21000,
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=600&q=80'
    ],
    features: ['Новый', 'Гарантия 1 год'],
    availability: 'В наличии на складе',
    deliveryDays: 'Доставка 1-2 дня',
  },
  {
    id: 3,
    title: 'Xiaomi 12 Lite',
    category: 'Xiaomi',
    marketMin: 14000,
    marketMax: 17000,
    minPrice: 11000,
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1621330396173-e41b1cafd17f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=600&q=80'
    ],
    features: ['Новый', 'Гарантия 1 год'],
    availability: 'Под заказ',
    deliveryDays: 'Доставка 5-7 дней',
  },
  {
    id: 4,
    title: 'Google Pixel 6',
    category: 'Google',
    marketMin: 23000,
    marketMax: 27000,
    minPrice: 19000,
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80'
    ],
    features: ['Новый', 'Гарантия 1 год'],
    availability: 'В наличии на складе',
    deliveryDays: 'Доставка 2-3 дня',
  }
];