import { Outlet } from 'react-router';
import { Footer, Header } from '../components';
import { OrderProvider } from '../context';

/** The frame of every page: the header, the page of the route and the footer. */
export const Layout = () => {
  return (
    <OrderProvider>
      {/* The footer stays at the bottom even when the page is short. */}
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="mx-auto mt-10 w-full max-w-6xl flex-1 px-4">
          <Outlet />
        </main>
        <Footer />
      </div>
    </OrderProvider>
  );
};
