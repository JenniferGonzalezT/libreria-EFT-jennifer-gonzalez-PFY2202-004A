export default function PaginacionCatalogo({
  paginaActual,
  totalPaginas,
  onCambiarPagina,
}) {
  if (totalPaginas <= 1) return null;

  return (
    <nav
      aria-label="Paginación de catálogo"
      data-testid="paginacion-catalogo"
      className="mt-8 flex flex-wrap items-center justify-between gap-4 bg-white rounded-xl p-4 border border-stone-200 shadow-sm"
    >
      <button
        type="button"
        data-testid="btn-pagina-anterior"
        onClick={() => onCambiarPagina(Math.max(1, paginaActual - 1))}
        disabled={paginaActual <= 1}
        className="btn-secundario disabled:opacity-40 disabled:cursor-not-allowed"
      >
        ← Anterior
      </button>

      <span
        data-testid="indicador-pagina"
        className="text-sm font-semibold text-color-oscuro"
      >
        Página {paginaActual} de {totalPaginas}
      </span>

      <button
        type="button"
        data-testid="btn-pagina-siguiente"
        onClick={() =>
          onCambiarPagina(Math.min(totalPaginas, paginaActual + 1))
        }
        disabled={paginaActual >= totalPaginas}
        className="btn-primario disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Siguiente →
      </button>
    </nav>
  );
}
