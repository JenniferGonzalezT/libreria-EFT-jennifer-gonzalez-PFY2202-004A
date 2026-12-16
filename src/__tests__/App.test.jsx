import { describe, test, expect } from '@jest/globals';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderConProveedores } from '../test-utils/renderConProveedores';
import App from '../App';

describe('Componente App y configuración de rutas (routes.config.jsx)', () => {
  test('renderiza Navbar, Footer y la vista Home en la ruta raíz "/"', async () => {
    renderConProveedores(<App />, { rutaInicial: '/' });

    expect(screen.getByTestId('navbar-principal')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(await screen.findByTestId('vista-home')).toBeInTheDocument();
  });

  test('permite navegar entre Préstamos por Usuario y Catálogo por Género', async () => {
    const user = userEvent.setup();
    renderConProveedores(<App />, { rutaInicial: '/' });

    await screen.findByTestId('vista-home');

    await user.click(screen.getByTestId('nav-prestamos'));
    expect(await screen.findByTestId('vista-prestamos')).toBeInTheDocument();

    await user.click(screen.getByTestId('nav-catalogo'));
    expect(await screen.findByTestId('vista-catalogo')).toBeInTheDocument();
  });

  test('muestra la vista NotFound (404) cuando la ruta no existe', async () => {
    renderConProveedores(<App />, { rutaInicial: '/ruta-inexistente-404' });

    expect(await screen.findByTestId('vista-not-found')).toBeInTheDocument();
  });
});
