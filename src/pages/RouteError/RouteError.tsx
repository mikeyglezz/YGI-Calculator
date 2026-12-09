import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { NotFound } from '../NotFound';

/** Turns whatever a loader threw into a message for the user. */
const describeError = (error: unknown) => {
  if (isRouteErrorResponse(error)) {
    return typeof error.data === 'string'
      ? error.data
      : `${error.status} ${error.statusText}`;
  }
  return error instanceof Error ? error.message : 'Error desconocido';
};

/** Shown in place of a page when its loader fails or throws a 404. */
export const RouteError = () => {
  const error = useRouteError();
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  if (isNotFound) return <NotFound message={describeError(error)} />;

  return (
    <div className="text-center">
      <h2 className="text-4xl font-black text-stone-900">Algo ha fallado</h2>
      <p className="mt-6 text-stone-600">{describeError(error)}</p>
      <Link
        to="/"
        className="bg-brand-700 hover:bg-brand-800 focus-visible:outline-brand-700 mt-6 inline-block rounded-xl px-6 py-3 font-bold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Volver al menú
      </Link>
    </div>
  );
};
