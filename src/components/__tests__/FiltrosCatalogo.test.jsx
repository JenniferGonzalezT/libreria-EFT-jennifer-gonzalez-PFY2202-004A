import { describe, test, expect, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FiltrosCatalogo from '../FiltrosCatalogo';

describe('Componente FiltrosCatalogo', () => {
  const generosMock = [
    { id: 'ficcion', nombre: 'Ficción' },
    { id: 'ciencia-ficcion', nombre: 'Ciencia Ficción' },
  ];

  test('renderiza opciones de género, contador y notifica cambios de género y búsqueda', async () => {
    const user = userEvent.setup();
    const onSeleccionarGenero = jest.fn();
    const onCambiarBusqueda = jest.fn();

    render(
      <FiltrosCatalogo
        generos={generosMock}
        generoSeleccionado=""
        onSeleccionarGenero={onSeleccionarGenero}
        busqueda=""
        onCambiarBusqueda={onCambiarBusqueda}
        mostradosCount={2}
        totalCount={5}
      />,
    );

    expect(screen.getByTestId('barra-filtros-catalogo')).toBeInTheDocument();
    expect(screen.getByTestId('contador-libros-mostrados')).toHaveTextContent(
      /mostrando 2 de 5 libros encontrados/i,
    );

    const selectGenero = screen.getByTestId('select-genero');
    await user.selectOptions(selectGenero, 'ficcion');
    expect(onSeleccionarGenero).toHaveBeenCalledWith('ficcion');

    const inputBusqueda = screen.getByTestId('input-buscar-libro');
    await user.type(inputBusqueda, 'Dune');
    expect(onCambiarBusqueda).toHaveBeenCalled();
  });

  test('renderiza valores por defecto cuando se omiten props opcionales', () => {
    render(<FiltrosCatalogo />);

    expect(screen.getByTestId('select-genero')).toHaveValue('');
    expect(screen.getByTestId('contador-libros-mostrados')).toHaveTextContent(
      /mostrando 0 de 0 libros encontrados/i,
    );
  });
});
