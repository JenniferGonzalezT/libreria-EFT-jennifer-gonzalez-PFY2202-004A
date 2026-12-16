import { describe, test, expect } from '@jest/globals';
import {
  construirUsuariosConPrestamos,
  construirLibrosPorGenero,
} from '../mockBuilders';

describe('Constructores de datos simulados (mockBuilders.js)', () => {
  const fuenteBase = {
    libros: [
      {
        id: 'lib-1',
        titulo: 'Dune',
        autor: 'Frank Herbert',
        isbn: '978-0441172719',
        genero: 'ciencia-ficcion',
        copiasTotales: 2,
      },
      {
        id: 'lib-2',
        titulo: 'Sapiens',
        autor: 'Yuval Noah Harari',
        isbn: '978-0062316097',
        genero: 'historia',
        copiasTotales: 3,
      },
      {
        id: 'lib-invalido',
        titulo: 'Libro roto',
        autor: '   ',
        isbn: '000',
        genero: 'ciencia-ficcion',
        copiasTotales: -1,
      },
    ],
    usuarios: [
      { id: 'usr-1', nombre: 'Camila Rojas', correo: 'camila@lecturas.cl' },
      { id: 'usr-2', nombre: 'Matías Sepúlveda', correo: 'matias@lecturas.cl' },
      { id: 'usr-vacio', nombre: '   ', correo: 'vacio@lecturas.cl' },
    ],
    prestamos: [
      {
        id: 'pre-1',
        usuarioId: 'usr-1',
        libroId: 'lib-1',
        fechaPrestamo: '2026-12-01',
        fechaDevolucion: '2026-12-22',
      },
      {
        id: 'pre-2',
        usuarioId: 'usr-2',
        libroId: 'lib-1',
        fechaPrestamo: '2026-12-03',
        fechaDevolucion: '2026-12-24',
      },
      {
        id: 'pre-invalido',
        usuarioId: 'usr-1',
        libroId: 'lib-1',
        fechaPrestamo: '',
        fechaDevolucion: '2026-12-25',
      },
    ],
  };

  test('construirUsuariosConPrestamos excluye usuarios inválidos y préstamos incompletos', () => {
    const usuarios = construirUsuariosConPrestamos(fuenteBase);
    expect(usuarios).toHaveLength(2);
    expect(usuarios[0].prestamos).toHaveLength(1);
    expect(usuarios[0].prestamos[0].libro.titulo).toBe('Dune');
    expect(usuarios[1].prestamos).toHaveLength(1);
  });

  test('construirLibrosPorGenero calcula copias disponibles y filtradas por género', () => {
    const librosCiencia = construirLibrosPorGenero('ciencia-ficcion', fuenteBase);
    expect(librosCiencia).toHaveLength(1);
    expect(librosCiencia[0]).toMatchObject({
      id: 'lib-1',
      copiasTotales: 2,
      copiasPrestadas: 2,
      copiasDisponibles: 0,
    });
    expect(librosCiencia[0].prestatarios).toHaveLength(2);

    const todosLosLibros = construirLibrosPorGenero('', fuenteBase);
    expect(todosLosLibros).toHaveLength(2);
  });

  test('maneja fuentes vacías, entradas no-arreglo y limita copiasPrestadas al total disponible', () => {
    expect(construirUsuariosConPrestamos()).toEqual([]);
    expect(construirLibrosPorGenero('ficcion')).toEqual([]);
    expect(
      construirUsuariosConPrestamos({
        libros: null,
        usuarios: undefined,
        prestamos: 'invalido',
      }),
    ).toEqual([]);

    // Si existen más préstamos que copiasTotales, recorta prestatarios al máximo posible
    const librosDesbordados = construirLibrosPorGenero('ficcion', {
      libros: [
        {
          id: 'lib-tope',
          titulo: 'Rayuela',
          autor: 'Julio Cortázar',
          isbn: '978-8420471839',
          genero: 'ficcion',
          copiasTotales: 1,
        },
      ],
      usuarios: [
        { id: 'u1', nombre: 'Ana' },
        { id: 'u2', nombre: 'Luis' },
      ],
      prestamos: [
        {
          id: 'p1',
          usuarioId: 'u1',
          libroId: 'lib-tope',
          fechaPrestamo: '2026-12-01',
          fechaDevolucion: '2026-12-15',
        },
        {
          id: 'p2',
          usuarioId: 'u2',
          libroId: 'lib-tope',
          fechaPrestamo: '2026-12-02',
          fechaDevolucion: '2026-12-16',
        },
      ],
    });

    expect(librosDesbordados[0].copiasPrestadas).toBe(1);
    expect(librosDesbordados[0].copiasDisponibles).toBe(0);
    expect(librosDesbordados[0].prestatarios).toHaveLength(1);
  });
});
