import { ApolloProvider } from '@apollo/client';
import { Box } from '@mui/material';
import AppFooter from './components/AppFooter/AppFooter';
import AppHeader from './components/AppHeader/AppHeader';
import Routes from './routes';
import client from './services/graphql/client';

const App = () => {
  return (
    <ApolloProvider client={ client }>
      <Box className="flex flex-col min-h-screen bg-orange-100">
        <AppHeader/>
        <Box className="flex flex-col grow w-[1200px] m-auto my-5 rounded-2xl bg-white">
          <Routes />
        </Box>
        <AppFooter/>
      </Box>
    </ApolloProvider>
  );
};

export default App;
