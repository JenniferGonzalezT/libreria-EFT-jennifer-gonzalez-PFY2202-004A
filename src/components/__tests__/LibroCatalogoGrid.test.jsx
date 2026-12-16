import { describe, test, expect } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import LibroCatalogoGrid, { MAX_LIBROS_POR_GENERO } from '../LibroCatalogoGrid';

describe('Componente LibroCatalogoGrid', () => {
  test('exporta MAX_LIBROS_POR_GENERO y renderiza las tarjetas de libros recibidas', () => {
    expect(MAX_LIBROS_POR_GENERO).toBe(10);

    const libros = [
      {
        id: 'lib-1',
        titulo: 'Dune',
        autor: 'Frank Herbert',
        isbn: '978-0441172719',
        copiasDisponibles: 2,
        copiasPrestadas: 1,
        prestatarios: [],
      },
      {
        id: 'lib-2',
        titulo: 'Ficciones',
        autor: 'Jorge Luis Borges',
        isbn: '978-0802130303',
        copiasDisponibles: 3,
        copiasPrestadas: 0,
        prestatarios: [],
      },
    ];

    render(<LibroCatalogoGrid libros={libros} />);

    expect(screen.getByTestId('grid-libros-genero')).toBeInTheDocument();
    expect(screen.getByTestId('libro-card-lib-1')).toBeInTheDocument();
    expect(screen.getByTestId('libro-card-lib-2')).toBeInTheDocument();
  });

  test('renderiza de forma segura cuando se omite libros o se pasa un valor no arreglo', () => {
    const { rerender } = render(<LibroCatalogoGrid />);
    expect(screen.getByTestId('grid-libros-genero')).toBeEmptyDOMElement();

    rerender(<LibroCatalogoGrid libros={null} />);
    expect(screen.getByTestId('grid-libros-genero')).toBeEmptyDOMElement();
  });
});
