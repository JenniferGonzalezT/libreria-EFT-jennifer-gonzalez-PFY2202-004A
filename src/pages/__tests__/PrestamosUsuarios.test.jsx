import { describe, test, expect } from '@jest/globals';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../../mocks/server';
import { renderConProveedores } from '../../test-utils/renderConProveedores';
import PrestamosUsuarios from '../PrestamosUsuarios';

describe('Página PrestamosUsuarios', () => {
  test('carga usuarios con préstamos y filtra por nombre', async () => {
    const user = userEvent.setup();

    server.use(
      http.get('*/api/usuarios-prestamos', () =>
        HttpResponse.json([
          {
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
          },
          {
            id: 'usr-2',
            nombre: 'Matías Sepúlveda',
            correo: 'matias@lecturas.cl',
            prestamos: [],
          },
        ]),
      ),
    );

    renderConProveedores(<PrestamosUsuarios />);

    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText('Matías Sepúlveda')).toBeInTheDocument();

    const inputBuscar = screen.getByTestId('input-buscar-usuario');
    await user.type(inputBuscar, 'Camila');

    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.queryByText('Matías Sepúlveda')).not.toBeInTheDocument();

    await user.clear(inputBuscar);
    await user.type(inputBuscar, 'UsuarioInexistente999');

    expect(screen.getByTestId('prestamos-vacio')).toBeInTheDocument();
  });

  test('muestra alerta de error si falla GET /api/usuarios-prestamos y reintenta con éxito', async () => {
    const user = userEvent.setup();
    let intento = 0;

    server.use(
      http.get('*/api/usuarios-prestamos', () => {
        intento += 1;
        if (intento === 1) {
          return HttpResponse.json(
            { message: 'Error interno' },
            { status: 500 },
          );
        }
        return HttpResponse.json([
          {
            id: 'usr-3',
            nombre: 'Sofía Paredes',
            correo: 'sofia@lecturas.cl',
            prestamos: [],
          },
        ]);
      }),
    );

    renderConProveedores(<PrestamosUsuarios />);

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /reintentar/i }));
    expect(await screen.findByText('Sofía Paredes')).toBeInTheDocument();
  });
});
