import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

export const GRAPHQL_ENDPOINT = `${import.meta.env.BASE_URL}graphql`;

// Se desactiva __typename porque los datos simulados en MSW son objetos planos
// y se expone una fábrica para crear clientes limpios en pruebas sin depender del singleton.
export function createApolloClient(uri = GRAPHQL_ENDPOINT) {
  return new ApolloClient({
    link: new HttpLink({ uri }),
    cache: new InMemoryCache({ addTypename: false }),
  });
}

export const apolloClient = createApolloClient(GRAPHQL_ENDPOINT);
