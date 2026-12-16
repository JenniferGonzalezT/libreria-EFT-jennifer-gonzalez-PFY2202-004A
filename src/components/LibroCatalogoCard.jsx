export default function LibroCatalogoCard({ libro }) {
  const prestatarios = libro.prestatarios || [];

  return (
    <article
      data-testid={`libro-card-${libro.id}`}
      className="card-base flex flex-col justify-between"
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3
            data-testid={`libro-titulo-${libro.id}`}
            className="text-lg font-serif font-bold text-color-oscuro leading-snug"
          >
            {libro.titulo}
          </h3>
        </div>

        <p className="text-sm text-stone-600 mb-1">
          Autor:{' '}
          <span className="font-medium text-color-oscuro">{libro.autor}</span>
        </p>
        <p className="text-xs text-stone-500 mb-4">
          ISBN: <span className="font-mono">{libro.isbn}</span>
        </p>

        <div className="grid grid-cols-2 gap-2.5 mb-4">
          <div className="rounded-lg bg-color-claro p-2.5 border border-stone-200">
            <span className="block text-[11px] uppercase tracking-wider text-stone-500">
              Disponibles
            </span>
            <span
              data-testid={`libro-disponibles-${libro.id}`}
              className="text-lg font-bold text-color-secundario"
            >
              {libro.copiasDisponibles}
            </span>
          </div>
          <div className="rounded-lg bg-color-claro p-2.5 border border-stone-200">
            <span className="block text-[11px] uppercase tracking-wider text-stone-500">
              Prestadas
            </span>
            <span
              data-testid={`libro-prestadas-${libro.id}`}
              className="text-lg font-bold text-color-primario"
            >
              {libro.copiasPrestadas}
            </span>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-stone-200">
        <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
          Usuarios con copia prestada
        </p>
        {prestatarios.length === 0 ? (
          <p
            data-testid={`libro-sin-prestatarios-${libro.id}`}
            className="text-xs text-stone-500 italic"
          >
            Sin copias prestadas actualmente.
          </p>
        ) : (
          <ul
            data-testid={`libro-prestatarios-${libro.id}`}
            className="space-y-1.5"
          >
            {prestatarios.map((prestatario, idx) => (
              <li
                key={
                  prestatario.id ||
                  `${prestatario.nombre}-${prestatario.fechaDevolucion}-${idx}`
                }
                className="text-xs bg-stone-50 border border-stone-200/80 rounded-md px-2.5 py-1.5 flex items-center justify-between gap-2"
              >
                <span className="font-medium text-color-oscuro">
                  {prestatario.nombre}
                </span>
                <span className="text-[11px] text-stone-500 whitespace-nowrap">
                  Dev: {prestatario.fechaDevolucion || '—'}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
