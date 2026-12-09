-- Calculator: the 12 products of the menu, the same as src/data/db.ts.
-- The image column is the path of the file inside the `products` bucket:
-- upload public/img/*.jpg (except logo.svg) to it with the same names.

insert into public.products (name, price, image) values
  ('Pizza a la Leña Chica', 30, 'pizza_chica.jpg'),
  ('Pizza a la Leña Mediana', 50, 'pizza_mediana.jpg'),
  ('Rebanada de Pay de Limón', 30, 'pay_limon.jpg'),
  ('Rebanada de Pastel de Chocolate', 30, 'pastel_chocolate.jpg'),
  ('Jugo de Naranja', 15, 'jugo_naranja.jpg'),
  ('Pizza a la Leña Grande', 70, 'pizza_grande.jpg'),
  ('Rib Eye 800g', 100, 'rib_eye.jpg'),
  ('Limonada', 15, 'limonada.jpg'),
  ('Tequila', 40, 'tequila.jpg'),
  ('Rebanada de Pay de Queso', 30, 'pay_queso.jpg'),
  ('Café Americano', 20, 'cafe_americano.jpg'),
  ('Café Capuchino', 40, 'cafe_capuchino.jpg');
