-- Calculator: let visitors add products from the browser.
-- Run it in the SQL Editor after schema.sql.
--
-- WARNING: these policies let ANYONE with the publishable key insert rows
-- and upload files. They are fine for a classroom project; a real restaurant
-- would restrict them to authenticated users.

grant insert on public.products to anon, authenticated;

create policy "Anyone can add a product"
  on public.products for insert
  to anon, authenticated
  with check (true);

create policy "Anyone can upload a product image"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'products');
