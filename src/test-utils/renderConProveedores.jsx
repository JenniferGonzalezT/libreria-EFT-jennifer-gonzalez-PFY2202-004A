import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { ApolloProvider } from '@apollo/client/react';
import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import prestamosReducer from '../store/prestamosSlice';

function crearStorePrueba(preloadedState) {
  return configureStore({
    reducer: { prestamos: prestamosReducer },
    ...(preloadedState ? { preloadedState } : {}),
  });
}

function crearClientePrueba(uri = '/graphql') {
  return new ApolloClient({
    link: new HttpLink({ uri }),
    cache: new InMemoryCache({ addTypename: false }),
  });
}

// Centraliza los proveedores de la app para pruebas de integración sin repetir boilerplate.
export function renderConProveedores(
  ui,
  {
    rutaInicial = '/',
    entries = [rutaInicial],
    uriGraphql = '/graphql',
    preloadedState,
    store,
    client,
  } = {},
) {
  const reduxStore = store ?? crearStorePrueba(preloadedState);
  const apolloClient = client ?? crearClientePrueba(uriGraphql);

  return {
    ...render(
      <Provider store={reduxStore}>
        <ApolloProvider client={apolloClient}>
          <MemoryRouter initialEntries={entries}>{ui}</MemoryRouter>
        </ApolloProvider>
      </Provider>,
    ),
    store: reduxStore,
    client: apolloClient,
  };
}
