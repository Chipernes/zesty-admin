import { ApolloProvider } from '@apollo/client';
import { Box } from '@mui/material';
import Routes from './routes';
import client from './services/graphql/client';

const App = () => {
  return (
    <ApolloProvider client={ client }>
      <Box className="flex flex-col min-h-screen bg-orange-100">
        <Box className="h-16 bg-gray-400">SOME HEADER WILL BE ADDED</Box>
        <Box className="flex flex-col grow w-[1200px] m-auto my-5 rounded-2xl bg-white">
          <Routes />
        </Box>
        <Box className="h-16 bg-gray-400">SOME FOOTER WILL BE ADDED</Box>
      </Box>
    </ApolloProvider>
  );
};

export default App;
