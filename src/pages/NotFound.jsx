import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section
      data-testid="vista-not-found"
      className="max-w-xl mx-auto px-4 py-20 text-center"
    >
      <p className="text-6xl font-extrabold text-color-primario mb-3">404</p>
      <h1 className="text-3xl font-serif font-bold text-color-oscuro mb-3">
        Página no encontrada
      </h1>
      <p className="text-stone-600 mb-8">
        La ruta que intentas visitar no existe en Lecturas para Todos.
      </p>
      <Link to="/" data-testid="btn-404-inicio" className="btn-primario inline-block">
        Volver al inicio
      </Link>
    </section>
  );
}
