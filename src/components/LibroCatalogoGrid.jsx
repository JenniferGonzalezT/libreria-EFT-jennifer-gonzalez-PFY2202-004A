import LibroCatalogoCard from './LibroCatalogoCard';

export const MAX_LIBROS_POR_GENERO = 10;

export default function LibroCatalogoGrid({ libros }) {
  const librosLimitados = (libros || []).slice(0, MAX_LIBROS_POR_GENERO);

  return (
    <div
      data-testid="grid-libros-genero"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {librosLimitados.map((libro) => (
        <LibroCatalogoCard key={libro.id} libro={libro} />
      ))}
    </div>
  );
}
