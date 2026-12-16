import BarraBusqueda from './BarraBusqueda';

export default function FiltrosCatalogo({
  generos = [],
  generoSeleccionado = '',
  onSeleccionarGenero,
  busqueda = '',
  onCambiarBusqueda,
  mostradosCount = 0,
  totalCount = 0,
}) {
  return (
    <div
      data-testid="barra-filtros-catalogo"
      className="bg-white rounded-2xl p-5 mb-8 shadow-sm border border-stone-200 flex flex-col lg:flex-row lg:items-end justify-between gap-4"
    >
      <div className="flex flex-col sm:flex-row gap-4 flex-1">
        <div className="w-full sm:w-60">
          <label
            htmlFor="selector-genero"
            className="block text-sm font-semibold text-color-oscuro mb-1.5"
          >
            Filtrar por género:
          </label>
          <select
            id="selector-genero"
            data-testid="select-genero"
            value={generoSeleccionado}
            onChange={(e) => onSeleccionarGenero?.(e.target.value)}
            className="select-form"
          >
            <option value="">Todos los géneros</option>
            {generos.map((genero) => (
              <option key={genero.id} value={genero.id}>
                {genero.nombre}
              </option>
            ))}
          </select>
        </div>

        <BarraBusqueda
          id="buscar-libro"
          testId="input-buscar-libro"
          etiqueta="Buscar por título, autor o ISBN"
          valor={busqueda}
          onChange={onCambiarBusqueda}
          placeholder="Ej. Borges, Dune o 978-..."
        />
      </div>

      <p
        data-testid="contador-libros-mostrados"
        className="text-sm text-stone-600"
      >
        Mostrando{' '}
        <strong className="text-color-oscuro">{mostradosCount}</strong> de{' '}
        <strong className="text-color-oscuro">{totalCount}</strong> libros
        encontrados
      </p>
    </div>
  );
}
