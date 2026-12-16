import { describe, test, expect, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import EstadoConsulta from '../EstadoConsulta';

describe('Componente EstadoConsulta', () => {
  test('muestra estado de carga cuando cargando es true', () => {
    render(
      <EstadoConsulta cargando={true} mensajeCarga="Cargando catálogo...">
        <p>Contenido principal</p>
      </EstadoConsulta>,
    );

    expect(screen.getByRole('status')).toHaveTextContent('Cargando catálogo...');
    expect(screen.queryByText('Contenido principal')).not.toBeInTheDocument();
  });

  test('muestra alerta de error y ejecuta onReintentar al hacer clic', async () => {
    const user = userEvent.setup();
    const onReintentar = jest.fn();

    render(
      <MemoryRouter>
        <EstadoConsulta
          cargando={false}
          error="Fallo de red"
          onReintentar={onReintentar}
        >
          <p>Contenido principal</p>
        </EstadoConsulta>
      </MemoryRouter>,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Fallo de red');
    await user.click(screen.getByRole('button', { name: /reintentar/i }));
    expect(onReintentar).toHaveBeenCalledTimes(1);
  });

  test('muestra estado vacío cuando vacio es true y renderiza children en estado normal', () => {
    const { rerender } = render(
      <EstadoConsulta
        cargando={false}
        error={null}
        vacio={true}
        mensajeVacio="Sin resultados"
        testIdVacio="vacio-test"
      >
        <p>Contenido principal</p>
      </EstadoConsulta>,
    );

    expect(screen.getByTestId('vacio-test')).toHaveTextContent('Sin resultados');
    expect(screen.queryByText('Contenido principal')).not.toBeInTheDocument();

    rerender(
      <EstadoConsulta cargando={false} error={null} vacio={false}>
        <p>Contenido principal</p>
      </EstadoConsulta>,
    );

    expect(screen.getByText('Contenido principal')).toBeInTheDocument();
  });
});
