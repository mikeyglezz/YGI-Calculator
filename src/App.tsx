import { Footer, Header, MenuItem } from './components';

const App = () => {
  return (
    <>
      <Header />

      <main className="mx-auto mt-10 grid max-w-6xl gap-10 px-4 lg:grid-cols-2">
        <section aria-labelledby="menu-title">
          <h2 id="menu-title" className="text-4xl font-black">
            Menú
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
            <MenuItem />
            <MenuItem />
            <MenuItem />
          </div>
        </section>

        <section
          aria-labelledby="order-title"
          className="rounded-lg border border-dashed border-gray-400 p-5"
        >
          <h2 id="order-title" className="text-4xl font-black">
            Orden
          </h2>
          <p className="mt-10 text-center">Tu orden está vacía</p>
          <p className="text-center text-sm text-gray-500">
            Añade productos desde el menú
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default App;
