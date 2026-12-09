import { NavLink } from 'react-router';

/** Classes of a link of the menu; the current page is highlighted. */
const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${isActive ? 'bg-white text-brand-800' : 'text-white hover:bg-brand-800'}`;

export const Header = () => {
  return (
    <header className="bg-brand-700 py-5 shadow-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 md:flex-row md:justify-between">
        <div className="flex items-center gap-4">
          <img
            className="size-12 shrink-0"
            src={`${import.meta.env.BASE_URL}img/logo.svg`}
            alt=""
          />
          <h1 className="text-center text-2xl font-bold text-white md:text-4xl">
            Calculadora de Propinas y Consumo
          </h1>
        </div>
        <nav aria-label="Principal">
          <ul className="flex gap-2">
            <li>
              <NavLink to="/" end className={navLinkClass}>
                Menú
              </NavLink>
            </li>
            <li>
              <NavLink to="/productos/nuevo" className={navLinkClass}>
                Nuevo producto
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};
