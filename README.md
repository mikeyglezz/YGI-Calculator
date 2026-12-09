# Calculator · Calculadora de propinas y consumo

Aplicación de React para tomar la orden de un restaurante: eliges productos del menú, ajustas las cantidades, escoges la propina (10 %, 20 %, 50 % u otro porcentaje) y ves el subtotal, la propina y el total a pagar en euros. El menú se guarda en Supabase, se pueden añadir productos nuevos con su imagen y la orden se conserva al recargar la página.

Práctica del módulo Desarrollo de Interfaces (2.º DAM), hecha en paralelo a GuitarLA.

- **Aplicación**: https://mikeyglezz.github.io/YGI-Calculator/
- **Storybook**: https://mikeyglezz.github.io/YGI-Calculator/storybook/
- **Documentación del código** (TypeDoc): https://mikeyglezz.github.io/YGI-Calculator/docs/

## Capturas

**Escritorio**, con productos y propina:

![Calculator en escritorio](docs/escritorio.png)

**Móvil**:

![Calculator en móvil](docs/movil.png)

## Tecnologías

| Parte         | Herramientas                                                     |
| ------------- | ---------------------------------------------------------------- |
| Interfaz      | React 19, TypeScript, Tailwind CSS 4, React Router 8 (data mode) |
| Datos         | Supabase (Postgres y Storage) con `@supabase/supabase-js`        |
| Herramientas  | Vite 8, ESLint, Prettier                                         |
| Tests         | Vitest y Testing Library (unitarios), Playwright y axe (e2e)     |
| Documentación | Storybook 10 (componentes), TypeDoc (código), este README        |
| CI            | GitHub Actions                                                   |

## Instalación

Necesitas Node.js 24 y npm, y un proyecto de [Supabase](https://supabase.com) (el plan gratuito basta).

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Prepara Supabase. En el **SQL Editor** del proyecto, ejecuta en este orden:
   - `supabase/schema.sql`: crea la tabla `products`, sus permisos de lectura y el bucket público `products`.
   - `supabase/seed.sql`: inserta los 12 productos del menú.
   - `supabase/insert-policies.sql`: permite añadir productos y subir imágenes desde la web.

3. Sube a **Storage → products** las 12 imágenes `.jpg` de `public/img/` con el mismo nombre (sin `logo.svg`).

4. Crea el archivo `.env` a partir del ejemplo y rellénalo (ver [Variables de entorno](#variables-de-entorno)):

   ```bash
   cp .env.example .env
   ```

5. Arranca la aplicación en `http://localhost:5173`:

   ```bash
   npm run dev
   ```

Los tests unitarios y Storybook **no necesitan Supabase**: usan el menú falso de `src/api/products/__mocks__`. Los tests de Playwright sí, porque prueban la aplicación de verdad contra el proyecto de tu `.env`.

## Variables de entorno

Se leen al compilar (`import.meta.env`) y están tipadas en `src/vite-env.d.ts`. Las dos son públicas: acaban en el navegador, y lo que protege los datos son los permisos y las políticas RLS de los archivos SQL.

| Variable                        | Valor                                                          | Dónde se encuentra          |
| ------------------------------- | -------------------------------------------------------------- | --------------------------- |
| `VITE_SUPABASE_URL`             | URL del proyecto, por ejemplo `https://xyzcompany.supabase.co` | Project Settings → Data API |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Clave publicable, empieza por `sb_publishable_`                | Project Settings → API Keys |

Si falta alguna, la aplicación se para con un error que indica qué hacer. El archivo `.env` está en el `.gitignore`; en GitHub, las dos variables se guardan como _secrets_ del repositorio para la CI y el despliegue.

## Scripts

| Script                    | Qué hace                                                                  |
| ------------------------- | ------------------------------------------------------------------------- |
| `npm run dev`             | Servidor de desarrollo en `http://localhost:5173`                         |
| `npm run build`           | Comprueba los tipos y genera la versión final en `dist/`                  |
| `npm run preview`         | Sirve la versión generada con `build`                                     |
| `npm run lint`            | Revisa el código con ESLint                                               |
| `npm run format`          | Formatea el código con Prettier                                           |
| `npm run format:check`    | Comprueba que el código está formateado                                   |
| `npm test`                | Tests unitarios con Vitest (`npx vitest run` para una pasada)             |
| `npm run coverage`        | Tests unitarios con el informe de cobertura en `coverage/`                |
| `npm run test:e2e`        | Tests de extremo a extremo con Playwright (`test:e2e:ui` con su interfaz) |
| `npm run storybook`       | Storybook en `http://localhost:6006`                                      |
| `npm run build-storybook` | Storybook estático en `storybook-static/`                                 |
| `npm run docs:api`        | Documentación del código con TypeDoc en `docs/api/`                       |

## Rutas

| Ruta               | Página                                                 | Datos                              |
| ------------------ | ------------------------------------------------------ | ---------------------------------- |
| `/`                | Menú y orden: productos, cantidades, propina y resumen | `productsLoader`                   |
| `/productos/:id`   | Detalle de un producto, con el botón para añadirlo     | `productLoader` (404 si no existe) |
| `/productos/nuevo` | Formulario para crear un producto con su imagen        | `createProductAction`              |
| cualquier otra     | Página no encontrada                                   | —                                  |

Todas comparten el `Layout` (cabecera con la navegación, la página y el pie). Si un loader falla, `RouteError` muestra el error dentro del layout; mientras carga una página, `<main>` se marca con `aria-busy` y aparece «Cargando…».

## API

Todo lo que habla con Supabase está en `src/api/products/products.ts`; el resto de la aplicación no importa el cliente.

| Función                  | Qué hace                                                                                       |
| ------------------------ | ---------------------------------------------------------------------------------------------- |
| `getProducts()`          | Lee el menú completo ordenado por id. Devuelve `MenuItem[]` con la URL pública de cada imagen. |
| `getProduct(id)`         | Lee un producto. Devuelve `MenuItem` o `null` si no existe.                                    |
| `createProduct(product)` | Sube la imagen al bucket `products` y después inserta la fila. Devuelve el producto con su id. |

Las tres lanzan un `Error` con el mensaje de Supabase si la petición falla. En la base de datos:

- **Tabla `products`**: `id`, `name`, `price` (mayor que 0), `image` (ruta del archivo en el bucket) y `created_at`. Cualquiera puede leer e insertar (RLS); nadie puede modificar ni borrar desde la web.
- **Bucket `products`**: público para leer; cualquiera puede subir archivos.

La documentación completa del código (API, loaders, contexto, hook, tipos y utilidades) se genera con TypeDoc:

```bash
npm run docs:api
```

y queda en `docs/api/index.html`.

## Tests

```bash
npx vitest run
npm run test:e2e
```

- **Vitest y Testing Library**: cada componente, el hook `useOrder` (con `renderHook` y `act`), el contexto, las validaciones (`it.each`), el layout, la página de error y un test de integración de `App` que recorre las rutas reales.
- **Playwright y axe**: el flujo completo (añadir, cambiar cantidades, propina, recargar y pagar), la propina personalizada, la navegación, el 404 y el formulario de nuevo producto, en escritorio y en móvil, con una auditoría de axe en cada pantalla. El test del formulario crea un producto «Playwright …» en tu proyecto cada vez que se ejecuta.

## Storybook

```bash
npm run storybook
```

Cada componente tiene sus stories, y las de `App` muestran cada ruta (menú, detalle, nuevo producto y páginas no encontradas). El panel _Accessibility_ no muestra violaciones.

## Estructura

```text
src/
├── api/          getProducts, getProduct y createProduct, con su __mocks__ para tests y Storybook
├── components/   Header, Footer, Loading, MenuItem, OrderContents, TipPercentageForm, OrderTotals
├── context/      OrderContext, OrderProvider y useOrderContext
├── data/         db.ts con los 12 productos del material de la práctica
├── hooks/        useOrder: la lógica de la orden, las constantes y la persistencia
├── layouts/      Layout: cabecera, página y pie
├── lib/          el cliente de Supabase
├── loaders/      loaders y action de las rutas
├── pages/        Home, ProductDetail, NewProduct, NotFound y RouteError
├── test/         helpers para renderizar con router
├── types/        MenuItem, OrderItem, NewProduct…
├── utils/        formatCurrency, validateCustomTip y validateNewProduct
└── router.tsx    las rutas
e2e/              tests de Playwright
supabase/         SQL de la tabla, el bucket, los datos y los permisos
```

## Integración continua

`.github/workflows/ci.yml` ejecuta en cada push a `main` y en cada pull request: `npm ci`, lint, `format:check`, los tests de Vitest, el build y el build de Storybook.

## Despliegue

`.github/workflows/deploy.yml` publica en GitHub Pages, en cada push a `main`, la aplicación, Storybook (`/storybook/`) y la documentación de TypeDoc (`/docs/`). Para que funcione:

- En **Settings → Pages**, la fuente (_Source_) tiene que ser **GitHub Actions**.
- En **Settings → Secrets and variables → Actions**, los _secrets_ `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY`, que se leen al compilar.

Como la web cuelga de una subcarpeta (`/<repo>/`), el build recibe `BASE_PATH`, que se usa como `base` de Vite y como `basename` del router, y `404.html` es una copia de `index.html` para que una ruta abierta directamente, como `/productos/9`, llegue al router.

## Mejoras para subir nota

- **M-01 Contexto**: `OrderProvider` crea la orden con `useOrder` y la comparte; las páginas la leen con `useOrderContext`, que da un error claro si se usa fuera del provider.
- **M-02 Rutas con React Router**: layout, menú, detalle de producto, página 404 y página de error, con loaders (ver [Rutas](#rutas)).
- **M-03 Datos en Supabase**: `supabase/schema.sql` y `seed.sql`, loaders que leen de la API, indicador de carga (`Loading` con `role="status"` y `aria-busy`) e imágenes en Storage.
- **M-04 Formulario de nuevo producto**: `createProductAction`, validación con `validateNewProduct` probada con `it.each`, errores accesibles (`aria-invalid`, `aria-describedby` y el foco en el primer campo con error), vista previa y subida de la imagen a Storage.
- **M-05 Propina personalizada**: campo numérico controlado, validado con `validateCustomTip` (entero de 1 a 100) y con su error anunciado (`role="alert"`, `aria-invalid` y `aria-describedby`).
- **M-06 Pruebas E2E con Playwright y auditoría con axe** (ver [Tests](#tests)).
- **M-07 Documentación**: TypeDoc del código y este README con la instalación, las variables de entorno y la API.
- **M-08 Integración continua con GitHub Actions** (ver [Integración continua](#integración-continua)).
- **M-09 Despliegue en GitHub Pages**: la aplicación, Storybook y la documentación publicadas (ver [Despliegue](#despliegue)).

Además, de la versión anterior: lectura segura de `localStorage` con datos corruptos, test de snapshot del `Footer`, cobertura por encima del 80 % (`npm run coverage`) y animación de las líneas nuevas que respeta `prefers-reduced-motion`.

## Imágenes

Las imágenes de los productos son las del material de la práctica. El logotipo (`public/img/logo.svg`) es propio.
