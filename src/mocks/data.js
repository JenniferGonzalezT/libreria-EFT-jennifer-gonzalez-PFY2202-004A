export const LATENCIA_MS = {
  prestamos: 500,
  generos: 300,
  librosPorGenero: 600,
};

export const GENEROS_LITERARIOS = [
  { id: 'ficcion', nombre: 'Ficción' },
  { id: 'ciencia-ficcion', nombre: 'Ciencia Ficción' },
  { id: 'historia', nombre: 'Historia' },
  { id: 'misterio', nombre: 'Misterio' },
];

export const LIBROS_MOCK = [
  // 12 libros válidos en "Ficción" para validar paginación de 10 en 10
  { id: 'lib-1', titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', isbn: '978-0307474728', genero: 'ficcion', copiasTotales: 5 },
  { id: 'lib-2', titulo: 'La sombra del viento', autor: 'Carlos Ruiz Zafón', isbn: '978-0143034902', genero: 'ficcion', copiasTotales: 4 },
  { id: 'lib-3', titulo: 'Rayuela', autor: 'Julio Cortázar', isbn: '978-8420471839', genero: 'ficcion', copiasTotales: 3 },
  { id: 'lib-4', titulo: 'Pedro Páramo', autor: 'Juan Rulfo', isbn: '978-8437604184', genero: 'ficcion', copiasTotales: 4 },
  { id: 'lib-5', titulo: 'Orgullo y prejuicio', autor: 'Jane Austen', isbn: '978-0141439518', genero: 'ficcion', copiasTotales: 6 },
  { id: 'lib-6', titulo: 'El túnel', autor: 'Ernesto Sabato', isbn: '978-8432216220', genero: 'ficcion', copiasTotales: 3 },
  { id: 'lib-7', titulo: 'Tokio blues (Norwegian Wood)', autor: 'Haruki Murakami', isbn: '978-0375704024', genero: 'ficcion', copiasTotales: 4 },
  { id: 'lib-8', titulo: 'La casa de los espíritus', autor: 'Isabel Allende', isbn: '978-1501117015', genero: 'ficcion', copiasTotales: 5 },
  { id: 'lib-9', titulo: 'Ficciones', autor: 'Jorge Luis Borges', isbn: '978-0802130303', genero: 'ficcion', copiasTotales: 3 },
  { id: 'lib-10', titulo: 'El amor en los tiempos del cólera', autor: 'Gabriel García Márquez', isbn: '978-0307389732', genero: 'ficcion', copiasTotales: 4 },
  { id: 'lib-11', titulo: 'Crimen y castigo', autor: 'Fiódor Dostoyevski', isbn: '978-0486415871', genero: 'ficcion', copiasTotales: 3 },
  { id: 'lib-12', titulo: 'Los detectives salvajes', autor: 'Roberto Bolaño', isbn: '978-0312427481', genero: 'ficcion', copiasTotales: 2 },

  // Casos borde corruptos en libros (deben ser descartados por el validador)
  { id: 'lib-borde-sin-autor', titulo: 'Libro sin autor válido', autor: '   ', isbn: '978-0000000001', genero: 'ficcion', copiasTotales: 2 },
  { id: 'lib-borde-sin-titulo', titulo: '   ', autor: 'Autor Desconocido', isbn: '978-0000000002', genero: 'ficcion', copiasTotales: 2 },
  { id: 'lib-borde-sin-isbn', titulo: 'Libro sin ISBN', autor: 'Autor Válido', isbn: '', genero: 'ficcion', copiasTotales: 2 },
  { id: 'lib-borde-cantidad-negativa', titulo: 'Libro con cantidad negativa', autor: 'Autor Válido', isbn: '978-0000000003', genero: 'ficcion', copiasTotales: -2 },

  // Ciencia Ficción
  { id: 'lib-13', titulo: 'Dune', autor: 'Frank Herbert', isbn: '978-0441172719', genero: 'ciencia-ficcion', copiasTotales: 5 },
  { id: 'lib-14', titulo: 'Fundación', autor: 'Isaac Asimov', isbn: '978-0553293357', genero: 'ciencia-ficcion', copiasTotales: 4 },
  { id: 'lib-15', titulo: 'Fahrenheit 451', autor: 'Ray Bradbury', isbn: '978-1451673319', genero: 'ciencia-ficcion', copiasTotales: 4 },

  // Historia
  { id: 'lib-16', titulo: 'Sapiens: De animales a dioses', autor: 'Yuval Noah Harari', isbn: '978-0062316097', genero: 'historia', copiasTotales: 6 },
  { id: 'lib-17', titulo: 'Breve historia de Chile', autor: 'Simon Collier', isbn: '978-8420682549', genero: 'historia', copiasTotales: 3 },

  // Misterio
  { id: 'lib-18', titulo: 'El nombre de la rosa', autor: 'Umberto Eco', isbn: '978-0156001311', genero: 'misterio', copiasTotales: 4 },
  { id: 'lib-19', titulo: 'Asesinato en el Orient Express', autor: 'Agatha Christie', isbn: '978-0062693662', genero: 'misterio', copiasTotales: 5 },
];

export const USUARIOS_MOCK = [
  { id: 'usr-1', nombre: 'Camila Rojas', correo: 'camila.rojas@lecturas.cl' },
  { id: 'usr-2', nombre: 'Matías Sepúlveda', correo: 'matias.sepulveda@lecturas.cl' },
  { id: 'usr-3', nombre: 'Valentina Núñez', correo: 'valentina.nunez@lecturas.cl' },
  { id: 'usr-4', nombre: 'Diego Contreras', correo: 'diego.contreras@lecturas.cl' },
  // Caso borde válido: 0 préstamos válidos
  { id: 'usr-5', nombre: 'Rodrigo Pérez', correo: 'rodrigo.perez@lecturas.cl' },
  // Caso borde corrupto: usuario sin nombre válido
  { id: 'usr-borde-corrupto', nombre: '   ', correo: 'corrupto@lecturas.cl' },
];

export const PRESTAMOS_MOCK = [
  {
    id: 'pre-1',
    usuarioId: 'usr-1',
    libroId: 'lib-1',
    fechaPrestamo: '2026-12-01',
    fechaDevolucion: '2026-12-22',
  },
  {
    id: 'pre-2',
    usuarioId: 'usr-1',
    libroId: 'lib-13',
    fechaPrestamo: '2026-12-05',
    fechaDevolucion: '2026-12-26',
  },
  {
    id: 'pre-3',
    usuarioId: 'usr-2',
    libroId: 'lib-1',
    fechaPrestamo: '2026-12-03',
    fechaDevolucion: '2026-12-24',
  },
  {
    id: 'pre-4',
    usuarioId: 'usr-3',
    libroId: 'lib-16',
    fechaPrestamo: '2026-12-08',
    fechaDevolucion: '2026-12-29',
  },
  {
    id: 'pre-5',
    usuarioId: 'usr-4',
    libroId: 'lib-18',
    fechaPrestamo: '2026-12-10',
    fechaDevolucion: '2026-12-31',
  },
  // Préstamos corruptos asociados a usuarios válidos (deben filtrarse sin invalidar al usuario)
  {
    id: 'pre-borde-sin-devolucion',
    usuarioId: 'usr-5',
    libroId: 'lib-borde-sin-titulo',
    fechaPrestamo: '2026-12-11',
    fechaDevolucion: '',
  },
  {
    id: 'pre-borde-sin-prestamo',
    usuarioId: 'usr-5',
    libroId: 'lib-borde-sin-isbn',
    fechaPrestamo: '',
    fechaDevolucion: '2026-12-28',
  },
  {
    id: 'pre-borde-libro-invalido',
    usuarioId: 'usr-5',
    libroId: 'lib-borde-sin-autor',
    fechaPrestamo: '2026-12-12',
    fechaDevolucion: '2026-12-30',
  },
  // Préstamo asociado a usuario inválido
  {
    id: 'pre-borde-usuario-invalido',
    usuarioId: 'usr-borde-corrupto',
    libroId: 'lib-borde-cantidad-negativa',
    fechaPrestamo: '2026-12-03',
    fechaDevolucion: '2026-12-24',
  },
];
