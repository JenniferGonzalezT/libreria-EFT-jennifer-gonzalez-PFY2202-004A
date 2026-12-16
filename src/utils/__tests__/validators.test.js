import { describe, test, expect } from '@jest/globals';
import {
  esTextoNoVacio,
  esEnteroNoNegativo,
  esLibroMockValido,
  esUsuarioMockValido,
  esPrestamoMockValido,
  esLibroCatalogoValido,
  validarLibrosCatalogo,
  esPrestamoUsuarioValido,
  esUsuarioPrestamoValido,
  validarUsuariosPrestamos,
  filtrarUsuariosPrestamos,
  filtrarLibrosCatalogo,
} from '../validators';

describe('Validadores y filtros de Lecturas para Todos (validators.js)', () => {
  describe('Helpers básicos: esTextoNoVacio y esEnteroNoNegativo', () => {
    test('valida textos no vacíos ignorando espacios en blanco', () => {
      expect(esTextoNoVacio('Cien años de soledad')).toBe(true);
      expect(esTextoNoVacio('   ')).toBe(false);
      expect(esTextoNoVacio('')).toBe(false);
      expect(esTextoNoVacio(null)).toBe(false);
      expect(esTextoNoVacio(123)).toBe(false);
    });

    test('valida enteros no negativos incluyendo el 0', () => {
      expect(esEnteroNoNegativo(0)).toBe(true);
      expect(esEnteroNoNegativo(5)).toBe(true);
      expect(esEnteroNoNegativo(-1)).toBe(false);
      expect(esEnteroNoNegativo(2.5)).toBe(false);
      expect(esEnteroNoNegativo(Number.NaN)).toBe(false);
      expect(esEnteroNoNegativo('3')).toBe(false);
    });
  });

  describe('Validadores de datos mock (esLibroMockValido, esUsuarioMockValido, esPrestamoMockValido)', () => {
    test('valida un libro mock correcto y rechaza datos inválidos o negativos', () => {
      const libroValido = {
        id: 'lib-1',
        titulo: 'Dune',
        autor: 'Frank Herbert',
        isbn: '978-0441172719',
        copiasTotales: 5,
      };
      expect(esLibroMockValido(libroValido)).toBe(true);
      expect(esLibroMockValido({ ...libroValido, copiasTotales: 0 })).toBe(true);
      expect(esLibroMockValido({ ...libroValido, copiasTotales: -2 })).toBe(false);
      expect(esLibroMockValido({ ...libroValido, autor: '   ' })).toBe(false);
      expect(esLibroMockValido(null)).toBe(false);
    });

    test('valida usuario mock y préstamo mock con mapas de referencia', () => {
      const usuariosMap = new Map([['usr-1', { id: 'usr-1', nombre: 'Camila' }]]);
      const librosMap = new Map([['lib-1', { id: 'lib-1', titulo: 'Dune' }]]);

      expect(esUsuarioMockValido({ id: 'usr-1', nombre: 'Camila' })).toBe(true);
      expect(esUsuarioMockValido({ id: 'usr-2', nombre: '   ' })).toBe(false);

      expect(
        esPrestamoMockValido(
          {
            id: 'pre-1',
            usuarioId: 'usr-1',
            libroId: 'lib-1',
            fechaPrestamo: '2026-12-01',
            fechaDevolucion: '2026-12-22',
          },
          usuariosMap,
          librosMap,
        ),
      ).toBe(true);

      expect(
        esPrestamoMockValido(
          {
            id: 'pre-2',
            usuarioId: 'usr-inexistente',
            libroId: 'lib-1',
            fechaPrestamo: '2026-12-01',
            fechaDevolucion: '2026-12-22',
          },
          usuariosMap,
          librosMap,
        ),
      ).toBe(false);
    });
  });

  describe('Validación y normalización de catálogo (esLibroCatalogoValido, validarLibrosCatalogo)', () => {
    test('filtra libros corruptos y recorta espacios en campos válidos', () => {
      const entrada = [
        {
          id: ' lib-1 ',
          titulo: ' Ficciones ',
          autor: ' Jorge Luis Borges ',
          isbn: ' 978-0802130303 ',
          copiasDisponibles: 2,
          copiasPrestadas: 1,
          prestatarios: [
            {
              id: ' usr-1 ',
              nombre: ' Camila Rojas ',
              fechaPrestamo: ' 2026-12-01 ',
              fechaDevolucion: ' 2026-12-22 ',
            },
          ],
        },
        {
          id: 'lib-corrupto',
          titulo: '',
          autor: 'Autor',
          isbn: '123',
          copiasDisponibles: -1,
          copiasPrestadas: 0,
          prestatarios: [],
        },
      ];

      const salida = validarLibrosCatalogo(entrada);
      expect(salida).toHaveLength(1);
      expect(salida[0]).toEqual({
        id: 'lib-1',
        titulo: 'Ficciones',
        autor: 'Jorge Luis Borges',
        isbn: '978-0802130303',
        copiasDisponibles: 2,
        copiasPrestadas: 1,
        prestatarios: [
          {
            id: 'usr-1',
            nombre: 'Camila Rojas',
            fechaPrestamo: '2026-12-01',
            fechaDevolucion: '2026-12-22',
          },
        ],
      });
      expect(esLibroCatalogoValido(null)).toBe(false);
      expect(validarLibrosCatalogo(null)).toEqual([]);
    });
  });

  describe('Validación de préstamos de usuario y filtros de búsqueda', () => {
    test('conserva usuario válido aunque tenga préstamos corruptos, y filtra los inválidos', () => {
      const usuarios = [
        {
          id: 'usr-5',
          nombre: 'Rodrigo Pérez',
          correo: 'rodrigo@lecturas.cl',
          prestamos: [
            {
              id: 'pre-malo',
              fechaPrestamo: '',
              fechaDevolucion: '2026-12-28',
              libro: { titulo: 'Libro', autor: 'Autor', isbn: '111' },
            },
            {
              id: 'pre-bueno',
              fechaPrestamo: '2026-12-01',
              fechaDevolucion: '2026-12-20',
              libro: {
                titulo: 'Rayuela',
                autor: 'Julio Cortázar',
                isbn: '978-8420471839',
              },
            },
          ],
        },
        {
          id: 'usr-corrupto',
          nombre: '   ',
          prestamos: [],
        },
      ];

      const validados = validarUsuariosPrestamos(usuarios);
      expect(validados).toHaveLength(1);
      expect(validados[0].nombre).toBe('Rodrigo Pérez');
      expect(validados[0].prestamos).toHaveLength(1);
      expect(validados[0].prestamos[0].id).toBe('pre-bueno');

      expect(esPrestamoUsuarioValido(null)).toBe(false);
      expect(esUsuarioPrestamoValido({ id: '1', nombre: 'A', prestamos: 'no' })).toBe(false);
      expect(validarUsuariosPrestamos(null)).toEqual([]);

      expect(filtrarUsuariosPrestamos(validados, 'cortázar')).toHaveLength(1);
      expect(filtrarUsuariosPrestamos(validados, 'no-existe')).toHaveLength(0);
      expect(filtrarUsuariosPrestamos(validados, '')).toHaveLength(1);
    });

    test('filtra libros del catálogo por título, autor o ISBN', () => {
      const libros = [
        { titulo: 'Dune', autor: 'Frank Herbert', isbn: '978-0441172719' },
        { titulo: 'Fundación', autor: 'Isaac Asimov', isbn: '978-0553293357' },
      ];

      expect(filtrarLibrosCatalogo(libros, 'herbert')).toHaveLength(1);
      expect(filtrarLibrosCatalogo(libros, '978-0553')).toHaveLength(1);
      expect(filtrarLibrosCatalogo(libros, '   ')).toHaveLength(2);
      expect(filtrarLibrosCatalogo(null, 'dune')).toEqual([]);
    });
  });
});
