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
      className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 bg-white rounded-xl p-4 border border-stone-200 shadow-sm"
    >
      <span
        data-testid="indicador-pagina"
        className="order-1 sm:order-2 text-sm font-semibold text-color-oscuro text-center"
      >
        Página {paginaActual} de {totalPaginas}
      </span>

      <div className="order-2 sm:order-1 w-full sm:w-auto flex items-center justify-between sm:justify-start gap-3">
        <button
          type="button"
          data-testid="btn-pagina-anterior"
          onClick={() => onCambiarPagina(Math.max(1, paginaActual - 1))}
          disabled={paginaActual <= 1}
          className="btn-secundario flex-1 sm:flex-initial disabled:opacity-40 disabled:cursor-not-allowed"
        >
          ← Anterior
        </button>

        <button
          type="button"
          data-testid="btn-pagina-siguiente"
          onClick={() =>
            onCambiarPagina(Math.min(totalPaginas, paginaActual + 1))
          }
          disabled={paginaActual >= totalPaginas}
          className="btn-primario flex-1 sm:flex-initial sm:order-3 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Siguiente →
        </button>
      </div>
    </nav>
  );
}
