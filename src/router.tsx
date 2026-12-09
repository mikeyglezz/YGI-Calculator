import { createBrowserRouter, type RouteObject } from 'react-router';
import { Loading } from './components';
import { Layout } from './layouts';
import { createProductAction, productLoader, productsLoader } from './loaders';
import { Home, NewProduct, NotFound, ProductDetail, RouteError } from './pages';

/** The routes of the Calculator: a layout with the header and footer, and its pages. */
export const routes: RouteObject[] = [
  {
    Component: Layout,
    HydrateFallback: Loading,
    children: [
      {
        // The error page goes inside the layout, so the header and the
        // footer stay when a page fails.
        ErrorBoundary: RouteError,
        children: [
          { index: true, Component: Home, loader: productsLoader },
          {
            path: 'productos/nuevo',
            Component: NewProduct,
            action: createProductAction,
          },
          {
            path: 'productos/:id',
            Component: ProductDetail,
            loader: productLoader,
          },
          { path: '*', Component: NotFound },
        ],
      },
    ],
  },
];

// basename follows Vite's base, so every route and <Link> keeps working if
// the app is served from a subfolder.
export const router = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_URL,
});
