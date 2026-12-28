export interface Product {
  id: number
  name: string
  category: string
  price: number
  rating: number
  createdAt: string
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Механическая клавиатура',
    category: 'Периферия',
    price: 12900,
    rating: 4.8,
    createdAt: '2026-03-14',
  },
  {
    id: 2,
    name: 'Монитор 27" 4K',
    category: 'Мониторы',
    price: 45500,
    rating: 4.9,
    createdAt: '2026-01-20',
  },
  {
    id: 3,
    name: 'Беспроводная мышь',
    category: 'Периферия',
    price: 5400,
    rating: 4.5,
    createdAt: '2026-05-02',
  },
  {
    id: 4,
    name: 'USB-C док-станция',
    category: 'Аксессуары',
    price: 7800,
    rating: 4.2,
    createdAt: '2026-02-11',
  },
  {
    id: 5,
    name: 'Студийные наушники',
    category: 'Аудио',
    price: 18900,
    rating: 4.7,
    createdAt: '2026-04-18',
  },
  {
    id: 6,
    name: 'Веб-камера Full HD',
    category: 'Аксессуары',
    price: 6200,
    rating: 4.3,
    createdAt: '2026-06-05',
  },
]
