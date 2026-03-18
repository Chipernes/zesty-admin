import { ApolloProvider } from '@apollo/client';
import { Box, CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import AppFooter from './components/AppFooter/AppFooter';
import AppHeader from './components/AppHeader/AppHeader';
import { CurrentUserProvider } from './contexts/user.tsx';
import { useLogout } from './hooks/useLogout.ts';
import Routes from './routes';
import client from './services/graphql/client';
import { theme } from './theme/theme';

const App = () => {
  useLogout();

  return (
    <ApolloProvider client={ client }>
      <ThemeProvider theme={ theme }>
        <CssBaseline />
        <CurrentUserProvider>
          <Box sx={ { display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default' } }>
            <AppHeader />
            <Box sx={ { display: 'flex', flexDirection: 'column', flexGrow: 1 } }>
              <Routes />
            </Box>
            <AppFooter />
          </Box>
        </CurrentUserProvider>
      </ThemeProvider>
    </ApolloProvider>
  );
};

export default App;
