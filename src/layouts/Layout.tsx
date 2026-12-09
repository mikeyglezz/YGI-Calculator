import { Outlet, useNavigation } from 'react-router';
import { Footer, Header, Loading } from '../components';
import { OrderProvider } from '../context';

/** The frame of every page: the header, the page of the route and the footer. */
export const Layout = () => {
  const navigation = useNavigation();
  const isLoading = navigation.state === 'loading';

  return (
    <OrderProvider>
      {/* The footer stays at the bottom even when the page is short. */}
      <div className="flex min-h-screen flex-col">
        <Header />
        {/* aria-busy tells assistive tech the region is being updated, and
            the current page stays visible, dimmed, until the next one is ready. */}
        <main
          className="mx-auto mt-10 w-full max-w-6xl flex-1 px-4"
          aria-busy={isLoading}
        >
          {isLoading && <Loading />}
          <div className={isLoading ? 'opacity-50 transition-opacity' : ''}>
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
    </OrderProvider>
  );
};
