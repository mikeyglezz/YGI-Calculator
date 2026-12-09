import { Link } from 'react-router';

type NotFoundProps = {
  message?: string;
};

export const NotFound = ({
  message = 'La dirección que has escrito no existe.',
}: NotFoundProps) => {
  return (
    <div className="text-center">
      <h2 className="text-4xl font-black text-stone-900">
        Página no encontrada
      </h2>
      <p className="mt-6 text-stone-600">{message}</p>
      <Link
        to="/"
        className="bg-brand-700 hover:bg-brand-800 focus-visible:outline-brand-700 mt-6 inline-block rounded-xl px-6 py-3 font-bold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Volver al menú
      </Link>
    </div>
  );
};
