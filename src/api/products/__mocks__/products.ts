import type { MenuItem, NewProduct } from '../../../types';

/**
 * Fake menu for the tests and Storybook: the 12 products of `db.ts`, with
 * their images in `public/img/`, and no network.
 *
 * It only imports types: Storybook pastes this file in place of the real
 * module, so a relative import of a value would be resolved from there.
 */
export const products: MenuItem[] = [
  {
    id: 1,
    name: 'Pizza a la Leña Chica',
    price: 30,
    image: 'img/pizza_chica.jpg',
  },
  {
    id: 2,
    name: 'Pizza a la Leña Mediana',
    price: 50,
    image: 'img/pizza_mediana.jpg',
  },
  {
    id: 3,
    name: 'Rebanada de Pay de Limón',
    price: 30,
    image: 'img/pay_limon.jpg',
  },
  {
    id: 4,
    name: 'Rebanada de Pastel de Chocolate',
    price: 30,
    image: 'img/pastel_chocolate.jpg',
  },
  { id: 5, name: 'Jugo de Naranja', price: 15, image: 'img/jugo_naranja.jpg' },
  {
    id: 6,
    name: 'Pizza a la Leña Grande',
    price: 70,
    image: 'img/pizza_grande.jpg',
  },
  { id: 7, name: 'Rib Eye 800g', price: 100, image: 'img/rib_eye.jpg' },
  { id: 8, name: 'Limonada', price: 15, image: 'img/limonada.jpg' },
  { id: 9, name: 'Tequila', price: 40, image: 'img/tequila.jpg' },
  {
    id: 10,
    name: 'Rebanada de Pay de Queso',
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

/** Products created during the current test or story. */
const created: MenuItem[] = [];

export const getProducts = async (): Promise<MenuItem[]> => [
  ...products,
  ...created,
];

export const getProduct = async (id: number): Promise<MenuItem | null> =>
  [...products, ...created].find((product) => product.id === id) ?? null;

export const createProduct = async (input: NewProduct): Promise<MenuItem> => {
  const product: MenuItem = {
    id: products.length + created.length + 1,
    name: input.name,
    price: input.price,
    image: 'img/pizza_chica.jpg',
  };
  created.push(product);
  return product;
};
