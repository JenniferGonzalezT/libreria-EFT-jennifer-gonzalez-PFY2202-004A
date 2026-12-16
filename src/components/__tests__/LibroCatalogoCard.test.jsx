import { describe, test, expect } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import LibroCatalogoCard from '../LibroCatalogoCard';

describe('Componente LibroCatalogoCard', () => {
  test('renderiza datos del libro, copias y lista de prestatarios con respaldo si falta fecha', () => {
    render(
      <LibroCatalogoCard
        libro={{
          id: 'lib-10',
          titulo: 'El Aleph',
          autor: 'Jorge Luis Borges',
          isbn: '978-0142437889',
          copiasDisponibles: 1,
          copiasPrestadas: 2,
          prestatarios: [
            {
              id: 'pre-1',
              nombre: 'Valentina Soto',
              fechaDevolucion: '2026-12-28',
            },
            {
              nombre: 'Tomás Herrera',
              fechaDevolucion: '',
            },
          ],
        }}
      />,
    );

    expect(screen.getByTestId('libro-card-lib-10')).toBeInTheDocument();
    expect(screen.getByTestId('libro-titulo-lib-10')).toHaveTextContent(
      'El Aleph',
    );
    expect(screen.getByTestId('libro-disponibles-lib-10')).toHaveTextContent('1');
    expect(screen.getByTestId('libro-prestadas-lib-10')).toHaveTextContent('2');
    expect(screen.getByTestId('libro-prestatarios-lib-10')).toBeInTheDocument();
    expect(screen.getByText('Valentina Soto')).toBeInTheDocument();
    expect(screen.getByText(/2026-12-28/)).toBeInTheDocument();
    expect(screen.getByText('Tomás Herrera')).toBeInTheDocument();
    expect(screen.getByText(/Dev: —/)).toBeInTheDocument();
  });

  test('muestra mensaje cuando el libro no tiene copias prestadas actualmente', () => {
    render(
      <LibroCatalogoCard
        libro={{
          id: 'lib-11',
          titulo: 'Crónica de una muerte anunciada',
          autor: 'Gabriel García Márquez',
          isbn: '978-1400034710',
          copiasDisponibles: 3,
          copiasPrestadas: 0,
          prestatarios: [],
        }}
      />,
    );

    expect(screen.getByTestId('libro-sin-prestatarios-lib-11')).toHaveTextContent(
      /sin copias prestadas actualmente/i,
    );
  });
});
