export const Header = () => {
  return (
    <header className="bg-gray-900 py-5">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 md:justify-center">
        <img className="size-12 shrink-0" src="/img/logo.svg" alt="" />
        <h1 className="m-0 flex-1 text-center text-2xl font-bold tracking-normal text-white md:flex-none md:text-4xl">
          Calculadora de Propinas y Consumo
        </h1>
      </div>
    </header>
  );
};
