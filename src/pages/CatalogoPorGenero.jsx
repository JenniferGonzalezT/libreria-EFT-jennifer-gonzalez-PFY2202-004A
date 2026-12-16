import { useDispatch, useSelector } from 'react-redux';
import { useQuery } from '@apollo/client/react';
import { seleccionarGenero } from '../store/prestamosSlice';
import { GET_LIBROS_POR_GENERO } from '../graphql/queries';
import { GENEROS_LITERARIOS } from '../mocks/data';
import EstadoConsulta from '../components/EstadoConsulta';
import LibroCatalogoGrid, { MAX_LIBROS_POR_GENERO } from '../components/LibroCatalogoGrid';

export default function CatalogoPorGenero() {
  const dispatch = useDispatch();
  const generoSeleccionado = useSelector((state) => state.prestamos.generoSeleccionado);

  const { data, loading, error, refetch } = useQuery(GET_LIBROS_POR_GENERO, {
    variables: { genero: generoSeleccionado },
  });

  const librosRecibidos = data?.librosPorGenero || [];
  const librosMostrados = librosRecibidos.slice(0, MAX_LIBROS_POR_GENERO);

  const mensajeError = error
    ? error.message?.toLowerCase().includes('failed to fetch')
      ? 'No pudimos conectar con el servicio de catálogo. Intenta nuevamente.'
      : error.message
    : null;

  return (
    <section data-testid="vista-catalogo" className="page-container">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-color-oscuro mb-2">
          Catálogo por Género Literario
        </h1>
        <p className="text-stone-600">
          Filtra por género para consultar disponibilidad de copias y usuarios con préstamos activos.
        </p>
      </div>

      <div className="bg-white rounded-xl p-5 mb-8 shadow-sm border border-stone-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="w-full sm:w-72">
          <label
            htmlFor="selector-genero"
            className="block text-sm font-semibold text-color-oscuro"
          >
            Filtrar por género:
          </label>
          <select
            id="selector-genero"
            data-testid="select-genero"
            value={generoSeleccionado}
            onChange={(e) => dispatch(seleccionarGenero(e.target.value))}
            className="select-form"
          >
            <option value="">Todos los géneros</option>
            {GENEROS_LITERARIOS.map((genero) => (
              <option key={genero.id} value={genero.id}>
                {genero.nombre}
              </option>
            ))}
          </select>
        </div>

        <p
          data-testid="contador-libros-mostrados"
          className="text-sm text-stone-600"
        >
          Mostrando{' '}
          <strong className="text-color-oscuro">{librosMostrados.length}</strong>{' '}
          de{' '}
          <strong className="text-color-oscuro">{librosRecibidos.length}</strong>{' '}
          libros encontrados
        </p>
      </div>

      <EstadoConsulta
        cargando={loading}
        error={mensajeError}
        onReintentar={() => refetch()}
        mensajeCarga="Consultando libros por género..."
        vacio={!loading && !mensajeError && librosMostrados.length === 0}
        mensajeVacio="No hay libros disponibles para el género seleccionado."
        testIdVacio="catalogo-vacio"
      >
        <LibroCatalogoGrid libros={librosRecibidos} />
      </EstadoConsulta>
    </section>
  );
}
