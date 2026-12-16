import { describe, test, expect, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BarraBusqueda from '../BarraBusqueda';

describe('Componente BarraBusqueda', () => {
  test('renderiza etiqueta, placeholder y llama onChange al escribir', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();

    render(
      <BarraBusqueda
        id="buscar-test"
        testId="input-buscar-test"
        etiqueta="Buscar libro"
        valor=""
        onChange={onChange}
        placeholder="Escribe un título..."
      />,
    );

    const input = screen.getByTestId('input-buscar-test');
    expect(screen.getByLabelText('Buscar libro')).toBe(input);
    expect(input).toHaveAttribute('placeholder', 'Escribe un título...');
    expect(screen.queryByRole('button', { name: /limpiar/i })).not.toBeInTheDocument();

    await user.type(input, 'Dune');
    expect(onChange).toHaveBeenCalled();
  });

  test('muestra el botón limpiar cuando hay valor y limpia al hacer clic', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();

    render(
      <BarraBusqueda
        id="buscar-test"
        testId="input-buscar-test"
        etiqueta="Buscar libro"
        valor="Borges"
        onChange={onChange}
      />,
    );

    const botonLimpiar = screen.getByTestId('limpiar-input-buscar-test');
    await user.click(botonLimpiar);

    expect(onChange).toHaveBeenCalledWith('');
  });

  test('funciona con valores por defecto y sin testId asignado', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();

    render(<BarraBusqueda valor="Texto" onChange={onChange} />);

    const input = screen.getByLabelText('Buscar');
    expect(input).toHaveAttribute('id', 'buscador');
    expect(input).toHaveAttribute('placeholder', 'Buscar...');

    const botonLimpiar = screen.getByRole('button', { name: /limpiar buscar/i });
    expect(botonLimpiar).not.toHaveAttribute('data-testid');

    await user.click(botonLimpiar);
    expect(onChange).toHaveBeenCalledWith('');
  });
});
