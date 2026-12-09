/** A product of the menu. */
export type MenuItem = {
  /** Unique identifier. */
  id: number;
  /** Name shown on the card and in the order. */
  name: string;
  /** Price in euros. */
  price: number;
  /** URL of the image: in Supabase Storage, or `img/…` for the local data. */
  image: string;
};

/** A line of the order: a product plus how many units of it. */
export type OrderItem = MenuItem & {
  /** Units of this product in the order. */
  quantity: number;
};

/** The data of the new product form, once it is valid. */
export type NewProduct = {
  /** Name shown on the card and in the order. */
  name: string;
  /** Price in euros, greater than zero. */
  price: number;
  /** Image chosen by the user, uploaded to Supabase Storage. */
  image: File;
};

/** One message per field of the new product form that is not valid. */
export type NewProductErrors = Partial<Record<keyof NewProduct, string>>;
