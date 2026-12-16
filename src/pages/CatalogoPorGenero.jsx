import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useQuery } from '@apollo/client/react';
import { seleccionarGenero } from '../store/prestamosSlice';
import { GET_LIBROS_POR_GENERO } from '../graphql/queries';
import {
  validarLibrosCatalogo,
  filtrarLibrosCatalogo,
} from '../utils/validators';
import EstadoConsulta from '../components/EstadoConsulta';
import FiltrosCatalogo from '../components/FiltrosCatalogo';
import PaginacionCatalogo from '../components/PaginacionCatalogo';
import LibroCatalogoGrid, {
  MAX_LIBROS_POR_GENERO,
} from '../components/LibroCatalogoGrid';

const GENEROS_RESPALDO = [
  { id: 'ficcion', nombre: 'Ficción' },
  { id: 'ciencia-ficcion', nombre: 'Ciencia Ficción' },
  { id: 'historia', nombre: 'Historia' },
  { id: 'misterio', nombre: 'Misterio' },
];

export default function CatalogoPorGenero() {
  const dispatch = useDispatch();
  const generoSeleccionado = useSelector(
    (state) => state.prestamos.generoSeleccionado ?? '',
  );
  const [generos, setGeneros] = useState(GENEROS_RESPALDO);
  const [busqueda, setBusqueda] = useState('');
  const [paginaActual, setPaginaActual] = useState(1);

  // Conserva GENEROS_RESPALDO si /api/generos falla o retorna una lista vacía.
  useEffect(() => {
    let activo = true;
    const base =
      (typeof window !== 'undefined' && window.__APP_BASE_URL__) ||
      import.meta.env.BASE_URL ||
      '/';
    const baseNormalizada = base.endsWith('/') ? base : `${base}/`;

    fetch(`${baseNormalizada}api/generos`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (activo && Array.isArray(data) && data.length > 0) {
          setGeneros(data);
        }
      })
      .catch(() => {});

    return () => {
      activo = false;
    };
  }, []);

  const { data, loading, error, refetch } = useQuery(GET_LIBROS_POR_GENERO, {
    variables: { genero: generoSeleccionado },
  });

  const manejarCambioGenero = (nuevoGenero) => {
    dispatch(seleccionarGenero(nuevoGenero));
    setPaginaActual(1);
  };

  const manejarCambioBusqueda = (nuevoTexto) => {
    setBusqueda(nuevoTexto);
    setPaginaActual(1);
  };

  const librosValidos = useMemo(
    () => validarLibrosCatalogo(data?.librosPorGenero),
    [data?.librosPorGenero],
  );

  const librosFiltrados = useMemo(
    () => filtrarLibrosCatalogo(librosValidos, busqueda),
    [librosValidos, busqueda],
  );

  const totalLibros = librosFiltrados.length;
  const totalPaginas = Math.max(
    1,
    Math.ceil(totalLibros / MAX_LIBROS_POR_GENERO),
  );
  // Evita que paginaActual supere totalPaginas al cambiar de filtro o búsqueda.
  const paginaSegura = Math.min(paginaActual, totalPaginas);

  const librosPagina = useMemo(() => {
    const inicio = (paginaSegura - 1) * MAX_LIBROS_POR_GENERO;
    return librosFiltrados.slice(inicio, inicio + MAX_LIBROS_POR_GENERO);
  }, [librosFiltrados, paginaSegura]);

  const mensajeError = error
    ? error.message?.toLowerCase().includes('failed to fetch')
      ? 'No pudimos conectar con el servicio de catálogo. Intenta nuevamente.'
      : error.message
    : null;

  const hayFiltrosActivos =
    Boolean(generoSeleccionado) || busqueda.trim().length > 0;

  return (
    <section data-testid="vista-catalogo" className="page-container">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-color-oscuro mb-2">
          Catálogo por Género Literario
        </h1>
        <p className="text-stone-600">
          Filtra por género y busca por título, autor o ISBN.
        </p>
      </div>

      <FiltrosCatalogo
        generos={generos}
        generoSeleccionado={generoSeleccionado}
        onSeleccionarGenero={manejarCambioGenero}
        busqueda={busqueda}
        onCambiarBusqueda={manejarCambioBusqueda}
        mostradosCount={librosPagina.length}
        totalCount={totalLibros}
      />

      <EstadoConsulta
        cargando={loading}
        error={mensajeError}
        onReintentar={() => refetch()}
        mensajeCarga="Consultando libros por género..."
        vacio={!loading && !mensajeError && totalLibros === 0}
        mensajeVacio={
          hayFiltrosActivos
            ? 'No hay libros que coincidan con el género o búsqueda seleccionados.'
            : 'No hay libros disponibles en el catálogo en este momento.'
        }
        testIdVacio="catalogo-vacio"
      >
        <>
          <LibroCatalogoGrid libros={librosPagina} />
          <PaginacionCatalogo
            paginaActual={paginaSegura}
            totalPaginas={totalPaginas}
            onCambiarPagina={setPaginaActual}
          />
        </>
      </EstadoConsulta>
    </section>
  );
}
