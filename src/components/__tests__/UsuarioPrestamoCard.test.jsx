import { describe, test, expect } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import UsuarioPrestamoCard from '../UsuarioPrestamoCard';

describe('Componente UsuarioPrestamoCard', () => {
  test('renderiza datos del usuario, contador singular/plural y préstamos con fallbacks', () => {
    const { rerender } = render(
      <UsuarioPrestamoCard
        usuario={{
          id: 'usr-1',
          nombre: 'Camila Rojas',
          correo: 'camila@lecturas.cl',
          prestamos: [
            {
              id: 'pre-1',
              fechaPrestamo: '2026-12-01',
              fechaDevolucion: '2026-12-22',
              libro: {
                titulo: 'Cien años de soledad',
                autor: 'Gabriel García Márquez',
                isbn: '978-0307474728',
              },
            },
          ],
        }}
      />,
    );

    expect(screen.getByTestId('usuario-card-usr-1')).toBeInTheDocument();
    expect(screen.getByTestId('usuario-nombre-usr-1')).toHaveTextContent(
      'Camila Rojas',
    );
    expect(screen.getByText('camila@lecturas.cl')).toBeInTheDocument();
    expect(screen.getByTestId('usuario-total-prestamos-usr-1')).toHaveTextContent(
      '1 préstamo',
    );
    expect(screen.getByTestId('prestamo-item-pre-1')).toHaveTextContent(
      /Cien años de soledad/i,
    );

    rerender(
      <UsuarioPrestamoCard
        usuario={{
          id: 'usr-2',
          nombre: 'Matías Sepúlveda',
          prestamos: [
            {
              id: 'pre-2',
              fechaPrestamo: '',
              fechaDevolucion: '',
              libro: null,
            },
            {
              id: 'pre-3',
              fechaPrestamo: '2026-12-05',
              fechaDevolucion: '2026-12-26',
              libro: { titulo: 'Dune', autor: 'Frank Herbert', isbn: '123' },
            },
          ],
        }}
      />,
    );

    expect(screen.getByTestId('usuario-total-prestamos-usr-2')).toHaveTextContent(
      '2 préstamos',
    );
    expect(screen.getByText('Título no disponible')).toBeInTheDocument();
    expect(screen.getAllByText('—').length).toBeGreaterThanOrEqual(2);
  });

  test('muestra mensaje cuando el usuario no tiene préstamos activos', () => {
    render(
      <UsuarioPrestamoCard
        usuario={{
          id: 'usr-3',
          nombre: 'Sofía Paredes',
          prestamos: [],
        }}
      />,
    );

    expect(screen.getByTestId('sin-prestamos-usr-3')).toHaveTextContent(
      /no tiene libros prestados actualmente/i,
    );
  });
});
