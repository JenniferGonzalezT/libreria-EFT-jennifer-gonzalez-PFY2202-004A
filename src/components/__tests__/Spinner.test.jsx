import { describe, test, expect } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import Spinner from '../Spinner';

describe('Componente Spinner', () => {
  test('renderiza el mensaje y data-testid por defecto cuando se omiten props', () => {
    render(<Spinner />);

    const spinner = screen.getByTestId('spinner-carga');
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveRole('status');
    expect(spinner).toHaveAttribute('aria-live', 'polite');
    expect(spinner).toHaveTextContent('Cargando información...');
  });

  test('renderiza mensaje y testId personalizados cuando se envían por props', () => {
    render(
      <Spinner
        mensaje="Cargando catálogo literario..."
        testId="spinner-catalogo"
      />,
    );

    const spinner = screen.getByTestId('spinner-catalogo');
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveTextContent('Cargando catálogo literario...');
  });
});
