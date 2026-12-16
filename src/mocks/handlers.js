import { http, graphql, HttpResponse, delay } from 'msw';
import {
  GENEROS_LITERARIOS,
  LIBROS_MOCK,
  USUARIOS_MOCK,
  PRESTAMOS_MOCK,
  LATENCIA_MS,
} from './data';
import {
  construirUsuariosConPrestamos,
  construirLibrosPorGenero,
} from '../utils/mockBuilders';
import { GRAPHQL_ENDPOINT } from '../graphql/client';

const graphqlApi = graphql.link(GRAPHQL_ENDPOINT);

const fuenteMock = {
  libros: LIBROS_MOCK,
  usuarios: USUARIOS_MOCK,
  prestamos: PRESTAMOS_MOCK,
};

export const handlers = [
  // REST: Listar géneros literarios
  http.get('*/api/generos', async () => {
    await delay(LATENCIA_MS.generos);
    return HttpResponse.json(GENEROS_LITERARIOS);
  }),

  // REST: Listar usuarios y los libros que han solicitado en préstamo
  http.get('*/api/usuarios-prestamos', async () => {
    await delay(LATENCIA_MS.prestamos);
    return HttpResponse.json(construirUsuariosConPrestamos(fuenteMock));
  }),

  // GraphQL: Listar libros filtrados por género con copias y prestatarios
  graphqlApi.query('GetLibrosPorGenero', async ({ variables }) => {
    await delay(LATENCIA_MS.librosPorGenero);
    const genero = variables?.genero || '';
    const libros = construirLibrosPorGenero(genero, fuenteMock);

    return HttpResponse.json({
      data: {
        librosPorGenero: libros,
      },
    });
  }),
];
