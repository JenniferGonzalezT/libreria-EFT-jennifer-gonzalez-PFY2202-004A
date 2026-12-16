import { describe, test, expect } from '@jest/globals';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphql, http, HttpResponse } from 'msw';
import { server } from '../../mocks/server';
import { renderConProveedores } from '../../test-utils/renderConProveedores';
import CatalogoPorGenero from '../CatalogoPorGenero';

const librosMock = Array.from({ length: 11 }, (_, i) => ({
  id: `lib-${i + 1}`,
  titulo: i === 0 ? 'Dune' : `Libro Ejemplo ${i + 1}`,
  autor: i === 0 ? 'Frank Herbert' : `Autor ${i + 1}`,
  isbn: `978-00000000${i + 1}`,
  genero: 'ciencia-ficcion',
  copiasDisponibles: 2,
  copiasPrestadas: 1,
  prestatarios: [
    {
      id: `pre-${i + 1}`,
      nombre: 'Camila Rojas',
      fechaPrestamo: '2026-12-01',
      fechaDevolucion: '2026-12-22',
    },
  ],
}));

function renderCatalogo(initialGenero = '') {
  return renderConProveedores(<CatalogoPorGenero />, {
    preloadedState: {
      prestamos: {
        usuariosPrestamos: [],
        estado: 'idle',
        error: null,
        generoSeleccionado: initialGenero,
      },
    },
  });
}

describe('Página CatalogoPorGenero', () => {
  test('carga libros, filtra por búsqueda y muestra estado vacío sin coincidencias', async () => {
    const user = userEvent.setup();

    server.use(
      http.get('*/api/generos', () =>
        HttpResponse.json([
          { id: 'ciencia-ficcion', nombre: 'Ciencia Ficción' },
          { id: 'historia', nombre: 'Historia' },
        ]),
      ),
      graphql.query('GetLibrosPorGenero', () =>
        HttpResponse.json({
          data: {
            librosPorGenero: librosMock.slice(0, 2),
          },
        }),
      ),
    );

    renderCatalogo();

    expect(await screen.findByText('Dune')).toBeInTheDocument();
    expect(screen.getByText('Libro Ejemplo 2')).toBeInTheDocument();

    const inputBusqueda = screen.getByTestId('input-buscar-libro');
    await user.type(inputBusqueda, 'Dune');

    expect(screen.getByText('Dune')).toBeInTheDocument();
    expect(screen.queryByText('Libro Ejemplo 2')).not.toBeInTheDocument();

    await user.clear(inputBusqueda);
    await user.type(inputBusqueda, 'TituloInexistenteXYZ');

    expect(screen.getByTestId('catalogo-vacio')).toBeInTheDocument();
  });

  test('pagina cuando hay más de 10 libros y permite cambiar género', async () => {
    const user = userEvent.setup();

    server.use(
      http.get('*/api/generos', () =>
        HttpResponse.json([
          { id: 'ciencia-ficcion', nombre: 'Ciencia Ficción' },
          { id: 'historia', nombre: 'Historia' },
        ]),
      ),
      graphql.query('GetLibrosPorGenero', () =>
        HttpResponse.json({
          data: {
            librosPorGenero: librosMock,
          },
        }),
      ),
    );

    renderCatalogo();

    expect(await screen.findByText('Dune')).toBeInTheDocument();
    expect(screen.getByTestId('indicador-pagina')).toHaveTextContent(
      'Página 1 de 2',
    );

    await user.click(screen.getByTestId('btn-pagina-siguiente'));
    expect(screen.getByTestId('indicador-pagina')).toHaveTextContent(
      'Página 2 de 2',
    );

    const selectGenero = screen.getByTestId('select-genero');
    await user.selectOptions(selectGenero, 'historia');
    await waitFor(() => {
      expect(selectGenero).toHaveValue('historia');
    });
  });

  test('muestra error si falla la consulta GraphQL y permite reintentar', async () => {
    const user = userEvent.setup();
    let intentos = 0;

    server.use(
      http.get('*/api/generos', () =>
        HttpResponse.json([{ id: 'ficcion', nombre: 'Ficción' }]),
      ),
      graphql.query('GetLibrosPorGenero', () => {
        intentos += 1;
        if (intentos === 1) {
          return HttpResponse.json({
            errors: [{ message: 'Fallo al consultar libros por género' }],
          });
        }
        return HttpResponse.json({
          data: {
            librosPorGenero: [librosMock[0]],
          },
        });
      }),
    );

    renderCatalogo();

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /reintentar/i }));
    expect(await screen.findByText('Dune')).toBeInTheDocument();
  });
});
