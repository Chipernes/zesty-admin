import { ApolloProvider } from '@apollo/client';
import { Box } from '@mui/material';
import AppFooter from './components/AppFooter/AppFooter';
import AppHeader from './components/AppHeader/AppHeader';
import { CurrentUserProvider } from './contexts/user.tsx';
import { useLogout } from './hooks/useLogout.ts';
import Routes from './routes';
import client from './services/graphql/client';

const App = () => {
  useLogout();

  return (
    <ApolloProvider client={ client }>
      <CurrentUserProvider>
        <Box className="flex flex-col min-h-screen">
          <AppHeader/>
          <Box className="flex flex-col grow">
            <Routes />
          </Box>
          <AppFooter/>
        </Box>
      </CurrentUserProvider>
    </ApolloProvider>
  );
};

export default App;
