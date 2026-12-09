import { data, redirect, type ActionFunctionArgs } from 'react-router';
import { createProduct } from '../api';
import { validateNewProduct } from '../utils';

/**
 * Receives the new product form (`POST /productos/nuevo`).
 *
 * @returns The validation errors with a 400 status, so the page can show
 * them next to each field.
 * @throws A redirect to the detail of the new product when it is created.
 */
export const createProductAction = async ({ request }: ActionFunctionArgs) => {
  const result = validateNewProduct(await request.formData());

  if (result.errors) {
    return data({ errors: result.errors }, { status: 400 });
  }

  const product = await createProduct(result.data);

  return redirect(`/productos/${product.id}`);
};
