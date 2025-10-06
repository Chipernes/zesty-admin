import { ApolloClient, ApolloLink, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';

const httpLink = createHttpLink({
  uri: import.meta.env.VITE_API_ENDPOINT,
});

const authLink = setContext((_req, { headers }) => {
  const token = 'some very secure token';

  return {
    headers: {
      ...headers,
      Authorization: token ? `Bearer ${token}` : '',
      Source: 'zesty-admin',
    },
  };
});

const client = new ApolloClient({
  link: ApolloLink.from([authLink, httpLink]),
  cache: new InMemoryCache({ addTypename: false }),
});

export default client;
