import { Link } from 'react-router';

export default function Home() {
  return (
    <section data-testid="vista-home" className="page-container">
      <div className="bg-color-primario text-color-claro rounded-2xl p-8 sm:p-12 mb-10 shadow-md">
        <p className="text-xs uppercase tracking-widest text-color-secundario font-semibold mb-2">
          Sistema de Consulta Bibliotecaria
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-3">
          Bienvenido a Lecturas para Todos
        </h1>
        <p className="text-color-claro/90 max-w-2xl text-base sm:text-lg">
          Consulta los préstamos activos por usuario y explora la disponibilidad de libros filtrados por género literario.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article data-testid="acceso-prestamos" className="card-base border-t-4 border-t-color-primario flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-serif font-bold text-color-oscuro mb-2">
              Usuarios y Libros Prestados
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mb-6">
              Revisa qué usuarios tienen libros en préstamo, junto con título, autor, ISBN y fechas de préstamo y devolución.
            </p>
          </div>
          <div>
            <Link
              to="/prestamos"
              data-testid="btn-ir-prestamos"
              className="btn-primario inline-block"
            >
              Ver préstamos por usuario
            </Link>
          </div>
        </article>

        <article data-testid="acceso-catalogo" className="card-base border-t-4 border-t-color-secundario flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-serif font-bold text-color-oscuro mb-2">
              Catálogo por Género
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mb-6">
              Filtra libros por género literario y consulta copias disponibles, prestadas y prestatarios actuales.
            </p>
          </div>
          <div>
            <Link
              to="/catalogo"
              data-testid="btn-ir-catalogo"
              className="btn-primario inline-block"
            >
              Explorar catálogo por género
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
