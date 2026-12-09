import { supabase } from '../../lib/supabase';
import type { MenuItem } from '../../types';

/** A row of the `products` table, as Supabase returns it. */
type ProductRow = {
  id: number;
  name: string;
  price: number;
  /** Path of the file inside the `products` bucket. */
  image: string;
};

/** Table of the menu. */
const TABLE = 'products';

/** Storage bucket with the product images. */
const BUCKET = 'products';

/** Columns read from the table. */
const COLUMNS = 'id, name, price, image';

/** Turns a row of the table into the product the app uses. */
const toProduct = (row: ProductRow): MenuItem => ({
  id: Number(row.id),
  name: row.name,
  price: Number(row.price),
  image: supabase.storage.from(BUCKET).getPublicUrl(row.image).data.publicUrl,
});

/**
 * Reads the whole menu, ordered by id.
 *
 * @throws An error with the message from Supabase when the query fails.
 */
export const getProducts = async (): Promise<MenuItem[]> => {
  const { data, error } = await supabase
    .from(TABLE)
    .select(COLUMNS)
    .order('id')
    .overrideTypes<ProductRow[], { merge: false }>();

  if (error) throw new Error(error.message);

  return data.map(toProduct);
};

/**
 * Reads one product by its id.
 *
 * @returns The product, or `null` when there is none with that id.
 * @throws An error with the message from Supabase when the query fails.
 */
export const getProduct = async (id: number): Promise<MenuItem | null> => {
  const { data, error } = await supabase
    .from(TABLE)
    .select(COLUMNS)
    .eq('id', id)
    .maybeSingle()
    .overrideTypes<ProductRow, { merge: false }>();

  if (error) throw new Error(error.message);

  return data ? toProduct(data) : null;
};
