import { describe, test, expect } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import AccesoVistaCard from '../AccesoVistaCard';

describe('Componente AccesoVistaCard', () => {
  test('renderiza título, descripción, enlace y aplica colorBorde por defecto', () => {
    render(
      <MemoryRouter>
        <AccesoVistaCard
          titulo="Usuarios y Libros Prestados"
          descripcion="Consulta préstamos activos."
          ruta="/prestamos"
          textoBoton="Ver préstamos"
          testIdCard="card-prestamos"
          testIdBoton="btn-prestamos"
        />
      </MemoryRouter>,
    );

    const card = screen.getByTestId('card-prestamos');
    expect(card).toHaveClass('border-t-color-primario');
    expect(screen.getByRole('heading', { name: 'Usuarios y Libros Prestados' })).toBeInTheDocument();
    expect(screen.getByText('Consulta préstamos activos.')).toBeInTheDocument();
    expect(screen.getByTestId('btn-prestamos')).toHaveAttribute('href', '/prestamos');
  });

  test('aplica colorBorde personalizado cuando se envía por props', () => {
    render(
      <MemoryRouter>
        <AccesoVistaCard
          titulo="Catálogo"
          descripcion="Filtra por género."
          ruta="/catalogo"
          textoBoton="Explorar"
          colorBorde="border-t-color-secundario"
          testIdCard="card-catalogo"
          testIdBoton="btn-catalogo"
        />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('card-catalogo')).toHaveClass('border-t-color-secundario');
  });
});
