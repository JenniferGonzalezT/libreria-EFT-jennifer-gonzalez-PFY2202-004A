import { describe, test, expect, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import MensajeError from '../MensajeError';

describe('Componente MensajeError', () => {
  test('renderiza el mensaje de respaldo por defecto, oculta Reintentar si no se pasa y muestra enlace al inicio', () => {
    render(
      <MemoryRouter>
        <MensajeError />
      </MemoryRouter>,
    );

    const alerta = screen.getByTestId('mensaje-error');
    expect(alerta).toHaveRole('alert');
    expect(alerta).toHaveTextContent(
      'No pudimos completar la consulta en este momento.',
    );
    expect(screen.queryByTestId('btn-reintentar')).not.toBeInTheDocument();
    expect(screen.getByTestId('link-volver-inicio')).toHaveAttribute('href', '/');
  });

  test('renderiza mensaje y testId personalizados, ejecuta onReintentar y oculta el enlace si mostrarInicio es false', async () => {
    const user = userEvent.setup();
    const onReintentar = jest.fn();

    render(
      <MemoryRouter>
        <MensajeError
          mensaje="Error específico de red"
          onReintentar={onReintentar}
          mostrarInicio={false}
          testId="error-catalogo"
        />
      </MemoryRouter>,
    );

    const alerta = screen.getByTestId('error-catalogo');
    expect(alerta).toHaveTextContent('Error específico de red');
    expect(screen.queryByTestId('link-volver-inicio')).not.toBeInTheDocument();

    await user.click(screen.getByTestId('btn-reintentar'));
    expect(onReintentar).toHaveBeenCalledTimes(1);
  });
});
