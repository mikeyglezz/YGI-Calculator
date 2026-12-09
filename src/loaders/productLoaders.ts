import { data, type LoaderFunctionArgs } from 'react-router';
import { menuItems } from '../data/db';

/** Loads the products of the menu for the home page. */
export const productsLoader = () => menuItems;

/**
 * Finds the product whose id is in the URL (`/productos/:id`).
 *
 * @throws A 404 response when there is no product with that id, so the
 * route shows the not found page.
 */
export const productLoader = ({ params }: LoaderFunctionArgs) => {
  const product = menuItems.find((item) => item.id === Number(params.id));

  if (!product) {
    throw data(`No existe ningún producto con el id ${params.id}.`, {
      status: 404,
    });
  }

  return product;
};
