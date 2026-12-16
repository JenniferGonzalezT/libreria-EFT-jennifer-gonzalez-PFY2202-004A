import { describe, test, expect } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import Footer from '../Footer';

describe('Componente Footer', () => {
  test('renderiza el pie de página institucional con la información de Lecturas para Todos', () => {
    render(<Footer />);

    const footer = screen.getByTestId('footer-principal');
    expect(footer).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBe(footer);
    expect(
      screen.getByText(/Lecturas para Todos — Sistema de Consulta Bibliotecaria/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/© 2026 Lecturas para Todos/i),
    ).toBeInTheDocument();
  });
});
