import { describe, test, expect, jest } from '@jest/globals';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderConProveedores } from '../test-utils/renderConProveedores';

let lanzarError = true;

function VistaConError() {
  if (lanzarError) {
    throw new Error('Fallo simulado en vista');
  }
  return <div data-testid="vista-recuperada">Vista cargada</div>;
}

// Registrar el mock en ESM antes de importar dinámicamente ../App
jest.unstable_mockModule('../routes/routes.config', () => ({
  rutasApp: [{ path: '/error-vista', element: <VistaConError /> }],
}));

const { default: App } = await import('../App');

describe('ErrorBoundaryVistas en App.jsx', () => {
  test('captura fallos en una vista, muestra MensajeError y recupera al reintentar', async () => {
    const user = userEvent.setup();
    lanzarError = true;
    const spyError = jest.spyOn(console, 'error').mockImplementation(() => {});

    renderConProveedores(<App />, { rutaInicial: '/error-vista' });

    const mensaje = await screen.findByText(
      /no fue posible cargar esta vista correctamente/i,
    );
    expect(mensaje).toBeInTheDocument();

    lanzarError = false;
    await user.click(screen.getByRole('button', { name: /reintentar/i }));

    expect(await screen.findByTestId('vista-recuperada')).toBeInTheDocument();
    spyError.mockRestore();
  });
});
