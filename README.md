# Calculator · Calculadora de propinas y consumo

Aplicación de React para tomar la orden de un restaurante: eliges productos del menú, ajustas las cantidades, escoges la propina (10 %, 20 % o 50 %) y ves el subtotal, la propina y el total a pagar en euros. La orden y la propina se guardan en `localStorage`, así que se conservan al recargar la página.

Práctica del módulo Desarrollo de Interfaces (2.º DAM), hecha en paralelo a GuitarLA con Vite, React, TypeScript y Tailwind CSS.

## Capturas

**Escritorio**, con productos y propina:

![Calculator en escritorio](docs/escritorio.png)

**Móvil**:

![Calculator en móvil](docs/movil.png)

## Instalación y ejecución

Necesitas Node.js y npm.

```bash
npm install
npm run dev
```

La aplicación se abre en `http://localhost:5173`.

Otros scripts:

| Script                 | Qué hace                                        |
| ---------------------- | ----------------------------------------------- |
| `npm run build`        | Comprueba los tipos y genera la versión final   |
| `npm run preview`      | Sirve la versión generada con `build`           |
| `npm run lint`         | Revisa el código con ESLint                     |
| `npm run format`       | Formatea el código con Prettier                 |
| `npm run format:check` | Comprueba que el código está formateado         |
| `npm run coverage`     | Pasa los tests y genera el informe de cobertura |
| `npm run docs:api`     | Genera la documentación del código con TypeDoc  |

## Tests

Los tests usan Vitest y Testing Library:

```bash
npm test
```

Hay tests de cada componente, del hook `useOrder` (con `renderHook` y `act`), de la función de formato de euros y un test de integración de `App`.

## Storybook

```bash
npm run storybook
```

Se abre en `http://localhost:6006`. Cada componente tiene sus stories, y las del panel de la orden tienen una versión vacía y otra con productos. El panel _Accessibility_ no muestra violaciones.

## Estructura

```
src/
├── components/   Header, Footer, MenuItem, OrderContents, TipPercentageForm, OrderTotals
├── data/         db.ts con los 12 productos del menú
├── hooks/        useOrder: la lógica de la orden, las constantes y la persistencia
├── types/        MenuItem y OrderItem
└── utils/        formatCurrency
```

## Mejoras para subir nota

- **S-04**: el hook `useOrder`, sus constantes y los tipos están documentados con comentarios de TypeDoc. La documentación se genera con `npm run docs:api` en `docs/api/` (configurada en `typedoc.json`) y no se sube al repositorio.
- **S-06**: si los datos guardados en `localStorage` están corruptos, el hook no falla y empieza con la orden vacía (`try/catch`), con su test.
- **S-07**: test de snapshot del `Footer`, además de su test de comportamiento.
- **S-08**: cobertura del hook y los componentes por encima del 80 % (100 % de líneas). El informe se genera con `npm run coverage` en la carpeta `coverage/`.
- **S-09**: las líneas nuevas de la orden aparecen con una animación suave (`animate-fade-in`, definida en `@theme`). Solo se aplica con `motion-safe:`, así que no se anima si el sistema tiene activado reducir el movimiento (`prefers-reduced-motion`).

## Imágenes

Las imágenes de los productos son las del material de la práctica. El logotipo (`public/img/logo.svg`) es propio.
