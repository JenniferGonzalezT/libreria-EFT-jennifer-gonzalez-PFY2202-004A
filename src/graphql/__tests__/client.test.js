import { describe, test, expect } from '@jest/globals';
import { ApolloClient, InMemoryCache } from '@apollo/client';
import {
  GRAPHQL_ENDPOINT,
  createApolloClient,
  apolloClient,
} from '../client';

describe('Cliente Apollo GraphQL (src/graphql/client.js)', () => {
  test('expone el endpoint con BASE_URL y crea instancias válidas de ApolloClient', () => {
    expect(GRAPHQL_ENDPOINT).toContain('graphql');
    expect(apolloClient).toBeInstanceOf(ApolloClient);
    expect(apolloClient.cache).toBeInstanceOf(InMemoryCache);

    const clientePorDefecto = createApolloClient();
    expect(clientePorDefecto).toBeInstanceOf(ApolloClient);

    const clientePersonalizado = createApolloClient('/graphql');
    expect(clientePersonalizado).toBeInstanceOf(ApolloClient);
    expect(clientePersonalizado).not.toBe(apolloClient);
    expect(clientePersonalizado).not.toBe(clientePorDefecto);
  });
});
