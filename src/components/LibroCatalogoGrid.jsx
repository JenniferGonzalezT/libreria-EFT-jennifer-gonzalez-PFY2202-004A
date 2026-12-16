import LibroCatalogoCard from './LibroCatalogoCard';

// Límite de libros por página en la vista de catálogo por género.
export const MAX_LIBROS_POR_GENERO = 10;

export default function LibroCatalogoGrid({ libros = [] }) {
  const listaLibros = Array.isArray(libros) ? libros : [];

  return (
    <div
      data-testid="grid-libros-genero"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {listaLibros.map((libro) => (
        <LibroCatalogoCard key={libro.id} libro={libro} />
      ))}
    </div>
  );
}
