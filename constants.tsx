
import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Urso de Pelúcia Premium',
    category: 'Pelúcias',
    costPrice: 45.00,
    sellPrice: 89.90,
    stock: 15,
    minStock: 5,
    image: 'https://picsum.photos/seed/bear/200',
    barcode: '7891234567890'
  },
  {
    id: '2',
    name: 'Caneca Personalizada Amor',
    category: 'Utensílios',
    costPrice: 12.00,
    sellPrice: 35.00,
    stock: 25,
    minStock: 10,
    image: 'https://picsum.photos/seed/mug/200',
    barcode: '7891234567891'
  },
  {
    id: '3',
    name: 'Arranjo de Flores Artificiais',
    category: 'Decoração',
    costPrice: 60.00,
    sellPrice: 149.00,
    stock: 8,
    minStock: 3,
    image: 'https://picsum.photos/seed/flower/200',
    barcode: '7891234567892'
  },
  {
    id: '4',
    name: 'Caixa de Bombons Finos',
    category: 'Chocolates',
    costPrice: 25.00,
    sellPrice: 55.00,
    stock: 4,
    minStock: 10,
    image: 'https://picsum.photos/seed/choco/200',
    barcode: '7891234567893'
  }
];

export const APP_THEME = {
  primary: 'pink-600',
  secondary: 'pink-50',
  accent: 'rose-500'
};
