import RestaurantIcon from '@mui/icons-material/Restaurant';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Typography,
  Button,
  CircularProgress,
  Alert,
} from '@mui/material';
import useLogin from './Login.hook.ts';

const getErrorMessage = (error: Error | null): string => {
  if (!error) return '';
  const msg = error.message?.toLowerCase() || '';
  if (msg.includes('unable to find') || msg.includes('not found')) {
    return 'Користувача з таким логіном не знайдено';
  }
  if (msg.includes('invalid credentials') || msg.includes('password')) {
    return 'Невірний пароль';
  }
  if (msg.includes('network') || msg.includes('fetch')) {
    return 'Помилка з\'єднання з сервером';
  }
  return 'Невірний логін або пароль';
};

const Login = () => {
  const {
    setLogin,
    setPassword,
    handleSigInSubmit,
    signInLoading,
    signInError,
  } = useLogin();

  return (
    <Box
      sx={
        {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #bbf7d0 100%)',
          p: 2,
        }
      }
    >
      <Card
        sx={
          {
            width: '100%',
            maxWidth: 420,
            borderRadius: 4,
            boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)',
            border: 'none',
          }
        }
      >
        <CardContent sx={ { p: 5 } }>
          <Box sx={ { display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 } }>
            <Box
              sx={
                {
                  width: 64,
                  height: 64,
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 2,
                  boxShadow: '0 10px 15px -3px rgb(22 163 74 / 0.3)',
                }
              }
            >
              <RestaurantIcon sx={ { fontSize: 32, color: '#fff' } } />
            </Box>

            <Typography
              variant="h4"
              sx={
                {
                  fontWeight: 700,
                  color: '#1e293b',
                  letterSpacing: '-0.02em',
                }
              }
            >
              Zesty
            </Typography>

            <Typography
              variant="body2"
              sx={ { color: '#64748b', mt: 1, textAlign: 'center' } }
            >
              Система управління рестораном
            </Typography>
          </Box>

          <form onSubmit={ handleSigInSubmit }>
            <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2.5 } }>
              <TextField
                label="Логін"
                variant="outlined"
                fullWidth
                autoComplete="username"
                onChange={ (e) => setLogin(e.target.value) }
              />

              <TextField
                label="Пароль"
                type="password"
                variant="outlined"
                fullWidth
                autoComplete="current-password"
                onChange={ (e) => setPassword(e.target.value) }
              />

              {
                signInError && (
                  <Alert severity="error" sx={ { borderRadius: 2 } }>
                    { getErrorMessage(signInError) }
                  </Alert>
                )
              }

              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={ signInLoading }
                sx={
                  {
                    mt: 1,
                    py: 1.5,
                    fontWeight: 600,
                    fontSize: '1rem',
                    background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                    boxShadow: '0 4px 14px 0 rgb(22 163 74 / 0.35)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #15803d 0%, #16a34a 100%)',
                      boxShadow: '0 6px 20px 0 rgb(22 163 74 / 0.45)',
                    },
                    '&:disabled': {
                      background: '#e2e8f0',
                    },
                  }
                }
              >
                {
                  signInLoading
                    ? <CircularProgress size={ 24 } sx={ { color: '#fff' } } />
                    : 'Увійти'
                }
              </Button>
            </Box>
          </form>

          <Typography
            variant="caption"
            sx={
              {
                display: 'block',
                textAlign: 'center',
                color: '#94a3b8',
                mt: 4,
              }
            }
          >
            Zesty Restaurant Management System
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Login;
