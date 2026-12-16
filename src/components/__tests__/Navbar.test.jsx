import { describe, test, expect } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import Navbar from '../Navbar';

describe('Componente Navbar', () => {
  test('renderiza marca y enlaces de navegación principales', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('navbar-principal')).toBeInTheDocument();
    expect(screen.getByTestId('brand-logo')).toHaveTextContent(
      'Lecturas para Todos',
    );
    expect(screen.getByTestId('nav-inicio')).toHaveAttribute('href', '/');
    expect(screen.getByTestId('nav-prestamos')).toHaveAttribute(
      'href',
      '/prestamos',
    );
    expect(screen.getByTestId('nav-catalogo')).toHaveAttribute(
      'href',
      '/catalogo',
    );
  });

  test('aplica estilo activo solo a la ruta actual', () => {
    render(
      <MemoryRouter initialEntries={['/catalogo']}>
        <Navbar />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('nav-catalogo')).toHaveClass('font-semibold');
    expect(screen.getByTestId('nav-inicio')).not.toHaveClass('font-semibold');
    expect(screen.getByTestId('nav-prestamos')).not.toHaveClass(
      'font-semibold',
    );
  });
});
