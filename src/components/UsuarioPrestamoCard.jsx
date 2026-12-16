export default function UsuarioPrestamoCard({ usuario }) {
  const prestamos = usuario.prestamos || [];

  return (
    <article
      data-testid={`usuario-card-${usuario.id}`}
      className="card-base flex flex-col justify-between"
    >
      <div>
        <div className="flex items-start justify-between gap-3 pb-3 mb-4 border-b border-stone-200">
          <div>
            <h3
              data-testid={`usuario-nombre-${usuario.id}`}
              className="text-xl font-serif font-bold text-color-oscuro"
            >
              {usuario.nombre}
            </h3>
            {usuario.correo && (
              <p className="text-xs text-stone-500 mt-0.5">{usuario.correo}</p>
            )}
          </div>
          <span
            data-testid={`usuario-total-prestamos-${usuario.id}`}
            className="badge-estado bg-color-primario/10 text-color-primario whitespace-nowrap"
          >
            {prestamos.length}{' '}
            {prestamos.length === 1 ? 'préstamo' : 'préstamos'}
          </span>
        </div>

        {prestamos.length === 0 ? (
          <p
            data-testid={`sin-prestamos-${usuario.id}`}
            className="text-sm text-stone-500 italic py-2"
          >
            Este usuario no tiene libros prestados actualmente.
          </p>
        ) : (
          <ul
            data-testid={`lista-prestamos-${usuario.id}`}
            className="space-y-3"
          >
            {prestamos.map((prestamo) => {
              const libro = prestamo.libro || {};
              return (
                <li
                  key={prestamo.id}
                  data-testid={`prestamo-item-${prestamo.id}`}
                  className="rounded-lg bg-color-claro/70 border border-stone-200/80 p-3.5"
                >
                  <p className="font-semibold text-color-oscuro text-sm sm:text-base">
                    {libro.titulo || 'Título no disponible'}
                  </p>
                  <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                    Autor:{' '}
                    <span className="font-medium text-color-oscuro">
                      {libro.autor || '—'}
                    </span>
                  </p>
                  <p className="text-xs text-stone-500 mt-0.5">
                    ISBN: <span className="font-mono">{libro.isbn || '—'}</span>
                  </p>
                  <div className="mt-2.5 pt-2 border-t border-stone-200 flex flex-wrap gap-x-4 gap-y-1 text-xs text-stone-700">
                    <span>
                      <strong>Préstamo:</strong>{' '}
                      {prestamo.fechaPrestamo || '—'}
                    </span>
                    <span>
                      <strong>Devolución:</strong>{' '}
                      {prestamo.fechaDevolucion || '—'}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </article>
  );
}
