import { http, graphql, HttpResponse, delay } from 'msw';
import {
  GENEROS_LITERARIOS,
  LIBROS_MOCK,
  USUARIOS_MOCK,
  PRESTAMOS_MOCK,
  LATENCIA_MS,
} from './data';
import { GRAPHQL_ENDPOINT } from '../graphql/client';

const graphqlApi = graphql.link(GRAPHQL_ENDPOINT);

function construirUsuariosConPrestamos() {
  const librosPorId = new Map(LIBROS_MOCK.map((libro) => [libro.id, libro]));

  return USUARIOS_MOCK.map((usuario) => {
    const prestamosUsuario = PRESTAMOS_MOCK.filter(
      (prestamo) => prestamo.usuarioId === usuario.id,
    ).map((prestamo) => {
      const libro = librosPorId.get(prestamo.libroId);
      return {
        id: prestamo.id,
        fechaPrestamo: prestamo.fechaPrestamo,
        fechaDevolucion: prestamo.fechaDevolucion,
        libro: libro
          ? {
              id: libro.id,
              titulo: libro.titulo,
              autor: libro.autor,
              isbn: libro.isbn,
              genero: libro.genero,
            }
          : null,
      };
    });

    return {
      ...usuario,
      prestamos: prestamosUsuario,
    };
  });
}

function construirLibrosPorGenero(genero) {
  const usuariosPorId = new Map(USUARIOS_MOCK.map((u) => [u.id, u]));

  const filtrados = genero
    ? LIBROS_MOCK.filter((libro) => libro.genero === genero)
    : LIBROS_MOCK;

  return filtrados.map((libro) => {
    const prestamosLibro = PRESTAMOS_MOCK.filter((p) => p.libroId === libro.id);
    const copiasPrestadas = prestamosLibro.length;
    const copiasDisponibles = Math.max(0, libro.copiasTotales - copiasPrestadas);

    const prestatarios = prestamosLibro
      .map((p) => {
        const usr = usuariosPorId.get(p.usuarioId);
        if (!usr) return null;
        return {
          id: usr.id,
          nombre: usr.nombre,
          fechaPrestamo: p.fechaPrestamo,
          fechaDevolucion: p.fechaDevolucion,
        };
      })
      .filter(Boolean);

    return {
      id: libro.id,
      titulo: libro.titulo,
      autor: libro.autor,
      isbn: libro.isbn,
      genero: libro.genero,
      copiasTotales: libro.copiasTotales,
      copiasPrestadas,
      copiasDisponibles,
      prestatarios,
    };
  });
}

export const handlers = [
  // REST: Listar géneros literarios
  http.get('*/api/generos', async () => {
    await delay(LATENCIA_MS.generos);
    return HttpResponse.json(GENEROS_LITERARIOS);
  }),

  // REST: Listar usuarios y los libros que han solicitado en préstamo
  http.get('*/api/usuarios-prestamos', async () => {
    await delay(LATENCIA_MS.prestamos);
    return HttpResponse.json(construirUsuariosConPrestamos());
  }),

  // GraphQL: Listar libros filtrados por género con copias y prestatarios
  graphqlApi.query('GetLibrosPorGenero', async ({ variables }) => {
    await delay(LATENCIA_MS.librosPorGenero);
    const genero = variables?.genero || '';
    const libros = construirLibrosPorGenero(genero);

    return HttpResponse.json({
      data: {
        librosPorGenero: libros,
      },
    });
  }),
];
