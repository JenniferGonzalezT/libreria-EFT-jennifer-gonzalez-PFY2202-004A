export function esTextoNoVacio(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

export function esEnteroNoNegativo(valor) {
  return typeof valor === 'number' && Number.isInteger(valor) && valor >= 0;
}

export function esLibroMockValido(libro) {
  return Boolean(
    libro &&
      typeof libro === 'object' &&
      esTextoNoVacio(libro.id) &&
      esTextoNoVacio(libro.titulo) &&
      esTextoNoVacio(libro.autor) &&
      esTextoNoVacio(libro.isbn) &&
      esEnteroNoNegativo(libro.copiasTotales),
  );
}

export function esUsuarioMockValido(usuario) {
  return Boolean(
    usuario &&
      typeof usuario === 'object' &&
      esTextoNoVacio(usuario.id) &&
      esTextoNoVacio(usuario.nombre),
  );
}

export function esPrestamoMockValido(prestamo, usuariosValidosMap, librosValidosMap) {
  return Boolean(
    prestamo &&
      typeof prestamo === 'object' &&
      esTextoNoVacio(prestamo.id) &&
      esTextoNoVacio(prestamo.fechaPrestamo) &&
      esTextoNoVacio(prestamo.fechaDevolucion) &&
      usuariosValidosMap?.has(prestamo.usuarioId) &&
      librosValidosMap?.has(prestamo.libroId),
  );
}

export function esPrestatarioValido(prestatario) {
  return Boolean(
    prestatario &&
      typeof prestatario === 'object' &&
      esTextoNoVacio(prestatario.id) &&
      esTextoNoVacio(prestatario.nombre) &&
      esTextoNoVacio(prestatario.fechaPrestamo) &&
      esTextoNoVacio(prestatario.fechaDevolucion),
  );
}

export function esLibroCatalogoValido(libro) {
  if (!libro || typeof libro !== 'object') return false;

  const prestatariosValidos = Array.isArray(libro.prestatarios)
    ? libro.prestatarios.every(esPrestatarioValido)
    : false;

  return (
    esTextoNoVacio(libro.id) &&
    esTextoNoVacio(libro.titulo) &&
    esTextoNoVacio(libro.autor) &&
    esTextoNoVacio(libro.isbn) &&
    esEnteroNoNegativo(libro.copiasDisponibles) &&
    esEnteroNoNegativo(libro.copiasPrestadas) &&
    prestatariosValidos
  );
}

export function validarLibrosCatalogo(lista) {
  if (!Array.isArray(lista)) return [];
  return lista.filter(esLibroCatalogoValido).map((libro) => ({
    ...libro,
    id: libro.id.trim(),
    titulo: libro.titulo.trim(),
    autor: libro.autor.trim(),
    isbn: libro.isbn.trim(),
    prestatarios: libro.prestatarios.map((p) => ({
      ...p,
      id: p.id.trim(),
      nombre: p.nombre.trim(),
      fechaPrestamo: p.fechaPrestamo.trim(),
      fechaDevolucion: p.fechaDevolucion.trim(),
    })),
  }));
}

export function esPrestamoUsuarioValido(prestamo) {
  if (!prestamo || typeof prestamo !== 'object') return false;
  const libro = prestamo.libro;

  return (
    esTextoNoVacio(prestamo.id) &&
    esTextoNoVacio(prestamo.fechaPrestamo) &&
    esTextoNoVacio(prestamo.fechaDevolucion) &&
    libro &&
    typeof libro === 'object' &&
    esTextoNoVacio(libro.titulo) &&
    esTextoNoVacio(libro.autor) &&
    esTextoNoVacio(libro.isbn)
  );
}

export function esUsuarioPrestamoValido(usuario) {
  if (!usuario || typeof usuario !== 'object') return false;
  if (!esTextoNoVacio(usuario.id) || !esTextoNoVacio(usuario.nombre)) {
    return false;
  }
  return Array.isArray(usuario.prestamos);
}

export function validarUsuariosPrestamos(lista) {
  if (!Array.isArray(lista)) return [];

  return lista.filter(esUsuarioPrestamoValido).map((usuario) => ({
    ...usuario,
    id: usuario.id.trim(),
    nombre: usuario.nombre.trim(),
    correo: esTextoNoVacio(usuario.correo) ? usuario.correo.trim() : '',
    prestamos: usuario.prestamos.filter(esPrestamoUsuarioValido).map((prestamo) => ({
      ...prestamo,
      id: prestamo.id.trim(),
      fechaPrestamo: prestamo.fechaPrestamo.trim(),
      fechaDevolucion: prestamo.fechaDevolucion.trim(),
      libro: {
        ...prestamo.libro,
        titulo: prestamo.libro.titulo.trim(),
        autor: prestamo.libro.autor.trim(),
        isbn: prestamo.libro.isbn.trim(),
      },
    })),
  }));
}

export function filtrarUsuariosPrestamos(lista, busqueda = '') {
  if (!Array.isArray(lista)) return [];
  const termino = typeof busqueda === 'string' ? busqueda.trim().toLowerCase() : '';
  if (!termino) return lista;

  return lista.filter((usuario) => {
    const coincideUsuario =
      usuario.nombre.toLowerCase().includes(termino) ||
      (typeof usuario.correo === 'string' &&
        usuario.correo.toLowerCase().includes(termino));

    const coincideLibro = usuario.prestamos.some((prestamo) => {
      const libro = prestamo.libro;
      return (
        libro.titulo.toLowerCase().includes(termino) ||
        libro.autor.toLowerCase().includes(termino) ||
        libro.isbn.toLowerCase().includes(termino)
      );
    });

    return coincideUsuario || coincideLibro;
  });
}

export function filtrarLibrosCatalogo(lista, busqueda = '') {
  if (!Array.isArray(lista)) return [];
  const termino = typeof busqueda === 'string' ? busqueda.trim().toLowerCase() : '';
  if (!termino) return lista;

  return lista.filter(
    (libro) =>
      libro.titulo.toLowerCase().includes(termino) ||
      libro.autor.toLowerCase().includes(termino) ||
      libro.isbn.toLowerCase().includes(termino),
  );
}
