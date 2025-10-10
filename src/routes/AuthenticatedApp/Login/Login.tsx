import {
  Box, Card, CardContent, TextField, Typography, Button, CircularProgress,
} from '@mui/material';
import useLogin from './Login.hook.ts';

const Login = () => {
  const {
    setLogin,
    setPassword,
    handleSigInSubmit,
    signInLoading,
    signInError,
  } = useLogin();

  return (
    <Box className="flex items-center justify-center min-h-screen bg-gray-600">
      <Card
        className="shadow-2xl rounded-2xl w-full max-w-md transition-transform"
        sx={ { backgroundColor: '#111827', color: '#f3f4f6' } }
      >
        <CardContent className="flex flex-col items-center p-8">
          <Typography variant="h5" fontWeight={ 700 } sx={ { color: '#f9fafb' } } gutterBottom>
            Вхід у систему
          </Typography>

          <Typography variant="body2" sx={ { color: '#9ca3af', mb: 4 } }>
            Введіть логін та пароль для входу в систему управління рестораном
          </Typography>

          <form onSubmit={ handleSigInSubmit } className="w-full flex flex-col gap-4">
            <TextField
              label="Логін"
              variant="outlined"
              fullWidth
              onChange={ (e) => setLogin(e.target.value) }
              sx={
                {
                  input: { color: '#e5e7eb' },
                  label: { color: '#9ca3af' },
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': { borderColor: '#374151' },
                    '&:hover fieldset': { borderColor: '#60a5fa' },
                    '&.Mui-focused fieldset': { borderColor: '#2563eb' },
                  },
                }
              }
            />

            <TextField
              label="Пароль"
              type="password"
              variant="outlined"
              fullWidth
              onChange={ (e) => setPassword(e.target.value) }
              sx={
                {
                  input: { color: '#e5e7eb' },
                  label: { color: '#9ca3af' },
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': { borderColor: '#374151' },
                    '&:hover fieldset': { borderColor: '#60a5fa' },
                    '&.Mui-focused fieldset': { borderColor: '#2563eb' },
                  },
                }
              }
            />

            {
              signInError && (
                <Typography variant="body2" sx={ { color: '#f87171', mt: 1, textAlign: 'center' } }>
                  { signInError.message }
                </Typography>
              )
            }

            <Button
              type="submit"
              variant="contained"
              disabled={ signInLoading }
              sx={
                {
                  mt: 2,
                  backgroundColor: '#2563eb',
                  fontWeight: 600,
                  py: 1.2,
                  '&:hover': { backgroundColor: '#1d4ed8' },
                }
              }
            >
              { signInLoading ? <CircularProgress size={ 24 } sx={ { color: '#fff' } } /> : 'Увійти' }
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Login;
