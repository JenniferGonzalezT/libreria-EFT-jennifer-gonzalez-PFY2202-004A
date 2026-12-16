import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

export const GRAPHQL_ENDPOINT = `${import.meta.env.BASE_URL}graphql`;

export function createApolloClient(uri = GRAPHQL_ENDPOINT) {
  return new ApolloClient({
    link: new HttpLink({ uri }),
    cache: new InMemoryCache({ addTypename: false }),
  });
}

export const apolloClient = createApolloClient(GRAPHQL_ENDPOINT);
