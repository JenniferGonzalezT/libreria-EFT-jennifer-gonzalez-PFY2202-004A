import {
  esLibroMockValido,
  esUsuarioMockValido,
  esPrestamoMockValido,
} from './validators';

function prepararDatosValidos({ libros = [], usuarios = [], prestamos = [] } = {}) {
  const librosValidosMap = new Map(
    (Array.isArray(libros) ? libros : [])
      .filter(esLibroMockValido)
      .map((libro) => [libro.id, libro]),
  );

  const usuariosValidos = (Array.isArray(usuarios) ? usuarios : []).filter(
    esUsuarioMockValido,
  );

  const usuariosValidosMap = new Map(
    usuariosValidos.map((usuario) => [usuario.id, usuario]),
  );

  const prestamosValidos = (Array.isArray(prestamos) ? prestamos : []).filter(
    (prestamo) =>
      esPrestamoMockValido(prestamo, usuariosValidosMap, librosValidosMap),
  );

  return {
    librosValidosMap,
    usuariosValidos,
    usuariosValidosMap,
    prestamosValidos,
  };
}

export function construirUsuariosConPrestamos(fuente = {}) {
  const { librosValidosMap, usuariosValidos, prestamosValidos } =
    prepararDatosValidos(fuente);

  return usuariosValidos.map((usuario) => {
    const prestamosUsuario = prestamosValidos
      .filter((prestamo) => prestamo.usuarioId === usuario.id)
      .map((prestamo) => {
        const libro = librosValidosMap.get(prestamo.libroId);
        return {
          id: prestamo.id,
          fechaPrestamo: prestamo.fechaPrestamo,
          fechaDevolucion: prestamo.fechaDevolucion,
          libro: {
            id: libro.id,
            titulo: libro.titulo,
            autor: libro.autor,
            isbn: libro.isbn,
            genero: libro.genero,
          },
        };
      });

    return {
      ...usuario,
      prestamos: prestamosUsuario,
    };
  });
}

export function construirLibrosPorGenero(genero, fuente = {}) {
  const { librosValidosMap, usuariosValidosMap, prestamosValidos } =
    prepararDatosValidos(fuente);

  const librosBase = Array.from(librosValidosMap.values());
  const filtrados = genero
    ? librosBase.filter((libro) => libro.genero === genero)
    : librosBase;

  return filtrados.map((libro) => {
    const prestamosLibro = prestamosValidos.filter(
      (prestamo) => prestamo.libroId === libro.id,
    );
    const copiasPrestadas = Math.min(
      libro.copiasTotales,
      prestamosLibro.length,
    );
    const copiasDisponibles = Math.max(
      0,
      libro.copiasTotales - copiasPrestadas,
    );

    const prestatarios = prestamosLibro
      .slice(0, copiasPrestadas)
      .map((prestamo) => {
        const usr = usuariosValidosMap.get(prestamo.usuarioId);
        if (!usr) return null;
        return {
          id: usr.id,
          nombre: usr.nombre,
          fechaPrestamo: prestamo.fechaPrestamo,
          fechaDevolucion: prestamo.fechaDevolucion,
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
