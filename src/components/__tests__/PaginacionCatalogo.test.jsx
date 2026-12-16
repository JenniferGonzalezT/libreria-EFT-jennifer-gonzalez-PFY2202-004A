import { describe, test, expect, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PaginacionCatalogo from '../PaginacionCatalogo';

describe('Componente PaginacionCatalogo', () => {
  test('no renderiza nada cuando totalPaginas es menor o igual a 1', () => {
    const { container } = render(
      <PaginacionCatalogo
        paginaActual={1}
        totalPaginas={1}
        onCambiarPagina={jest.fn()}
      />,
    );

    expect(container.firstChild).toBeNull();
  });

  test('deshabilita Anterior en la primera página y permite avanzar a la siguiente', async () => {
    const user = userEvent.setup();
    const onCambiarPagina = jest.fn();

    render(
      <PaginacionCatalogo
        paginaActual={1}
        totalPaginas={3}
        onCambiarPagina={onCambiarPagina}
      />,
    );

    expect(screen.getByTestId('indicador-pagina')).toHaveTextContent(
      'Página 1 de 3',
    );
    expect(screen.getByTestId('btn-pagina-anterior')).toBeDisabled();
    expect(screen.getByTestId('btn-pagina-siguiente')).toBeEnabled();

    await user.click(screen.getByTestId('btn-pagina-siguiente'));
    expect(onCambiarPagina).toHaveBeenCalledWith(2);
  });

  test('deshabilita Siguiente en la última página y permite retroceder', async () => {
    const user = userEvent.setup();
    const onCambiarPagina = jest.fn();

    render(
      <PaginacionCatalogo
        paginaActual={3}
        totalPaginas={3}
        onCambiarPagina={onCambiarPagina}
      />,
    );

    expect(screen.getByTestId('btn-pagina-siguiente')).toBeDisabled();
    expect(screen.getByTestId('btn-pagina-anterior')).toBeEnabled();

    await user.click(screen.getByTestId('btn-pagina-anterior'));
    expect(onCambiarPagina).toHaveBeenCalledWith(2);
  });
});
