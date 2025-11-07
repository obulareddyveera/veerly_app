import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

const client = new ApolloClient({
  link: new HttpLink({
    uri: 'https://api-veerly-dev.up.railway.app/serve/graphql', // your NestJS GraphQL endpoint
  }),
  cache: new InMemoryCache(),
});

export default client;
