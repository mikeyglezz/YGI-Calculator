import { data, type LoaderFunctionArgs } from 'react-router';
import { getProduct, getProducts } from '../api';

/** Loads the products of the menu for the home page. */
export const productsLoader = () => getProducts();

/**
 * Finds the product whose id is in the URL (`/productos/:id`).
 *
 * @throws A 404 response when there is no product with that id, so the
 * route shows the not found page.
 */
export const productLoader = async ({ params }: LoaderFunctionArgs) => {
  const id = Number(params.id);
  const product = Number.isInteger(id) ? await getProduct(id) : null;

  if (!product) {
    throw data(`No existe ningún producto con el id ${params.id}.`, {
      status: 404,
    });
  }

  return product;
};
