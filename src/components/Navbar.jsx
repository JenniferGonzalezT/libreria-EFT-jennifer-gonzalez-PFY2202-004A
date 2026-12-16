import { NavLink, Link } from 'react-router';

export default function Navbar() {
  const obtenerClaseEnlace = ({ isActive }) =>
    isActive
      ? 'text-color-claro border-b-2 border-color-secundario pb-1 font-semibold transition-colors'
      : 'text-stone-300 hover:text-white pb-1 transition-colors';

  return (
    <header className="bg-color-oscuro text-color-claro shadow-md sticky top-0 z-40">
      <nav
        aria-label="Navegación principal"
        data-testid="navbar-principal"
        className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4"
      >
        <Link
          to="/"
          data-testid="brand-logo"
          className="text-xl sm:text-2xl font-serif font-bold tracking-wide text-color-claro flex items-center gap-2"
        >
          <span aria-hidden="true">📖</span>
          <span>Lecturas para Todos</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-sm sm:text-base">
          {/* `end` evita que Inicio quede marcado como activo al navegar a otras rutas */}
          <NavLink
            to="/"
            end
            className={obtenerClaseEnlace}
            data-testid="nav-inicio"
          >
            Inicio
          </NavLink>
          <NavLink
            to="/prestamos"
            className={obtenerClaseEnlace}
            data-testid="nav-prestamos"
          >
            Préstamos por Usuario
          </NavLink>
          <NavLink
            to="/catalogo"
            className={obtenerClaseEnlace}
            data-testid="nav-catalogo"
          >
            Catálogo por Género
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
