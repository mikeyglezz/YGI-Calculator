import type { MenuItem } from '../types';

/**
 * The 12 products of the practice material. The app reads them from Supabase
 * (`supabase/seed.sql` inserts these same rows); the fake menu of the tests and
 * Storybook (`src/api/products/__mocks__`) repeats them.
 */
export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Pizza Chica',
    price: 30,
    image: 'img/pizza_chica.jpg',
  },
  {
    id: 2,
    name: 'Pizza Mediana',
    price: 50,
    image: 'img/pizza_mediana.jpg',
  },
  {
    id: 3,
    name: 'Pay Limón',
    price: 30,
    image: 'img/pay_limon.jpg',
  },
  {
    id: 4,
    name: 'Pastel Chocolate',
    price: 30,
    image: 'img/pastel_chocolate.jpg',
  },
  { id: 5, name: 'Jugo Naranja', price: 15, image: 'img/jugo_naranja.jpg' },
  {
    id: 6,
    name: 'Pizza Grande',
    price: 70,
    image: 'img/pizza_grande.jpg',
  },
  { id: 7, name: 'Rib Eye', price: 100, image: 'img/rib_eye.jpg' },
  { id: 8, name: 'Limonada', price: 15, image: 'img/limonada.jpg' },
  { id: 9, name: 'Tequila', price: 40, image: 'img/tequila.jpg' },
  {
    id: 10,
    name: 'Pay Queso',
    price: 30,
    image: 'img/pay_queso.jpg',
  },
  {
    id: 11,
    name: 'Café Americano',
    price: 20,
    image: 'img/cafe_americano.jpg',
  },
  {
    id: 12,
    name: 'Café Capuchino',
    price: 40,
    image: 'img/cafe_capuchino.jpg',
  },
];
