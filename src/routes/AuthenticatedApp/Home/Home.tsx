import { Box, Card, CardContent, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import useGetAllMenus from '../../../basics/graphql/queries/getAllMenus.ts';

const Home = () => {
  const navigate = useNavigate();
  const role = 'service';

  const handleRightCardClick = () => {
    if (role === 'service') navigate('/service');
    else if (role === 'kitchen') navigate('/kitchen');
    else navigate('/administration');
  };

  const { data: allMenus, loading, error } = useGetAllMenus();

  console.log(allMenus);
  console.log(loading);
  console.log(error);

  return (
    <Box className="flex items-center justify-center flex-1 bg-gray-500">
      <Box className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl p-6">
        <Card
          className="transition-transform shadow-2xl rounded-2xl"
          sx={ { backgroundColor: '#111827', color: '#d1d5db' } }
        >
          <CardContent className="flex flex-col items-center justify-center h-64 text-center">
            <Typography variant="h5" fontWeight={ 700 } sx={ { color: '#f9fafb' } }>
              Клієнтський Вебсайт
            </Typography>
            <Typography variant="body2" sx={ { mt: 2, color: '#9ca3af' } }>
              Перейти на сайт для клієнтів з меню, замовленнями та доставкою
            </Typography>
            <Button
              variant="contained"
              onClick={ () => window.open('https://zesty-client.vercel.app/', '_blank') }
              sx={
                {
                  mt: 3,
                  backgroundColor: '#10b981',
                  fontWeight: 600,
                  '&:hover': { backgroundColor: '#059669' },
                }
              }
            >
              Перейти на сайт
            </Button>
          </CardContent>
        </Card>

        <Card
          className="transition-transform shadow-2xl rounded-2xl"
          sx={ { backgroundColor: '#111827', color: '#d1d5db' } }
        >
          <CardContent className="flex flex-col items-center justify-center h-64 text-center">
            <Typography variant="h5" fontWeight={ 700 } sx={ { color: '#f9fafb' } }>
              Портал Персоналу
            </Typography>
            <Typography variant="body2" sx={ { mt: 2, color: '#9ca3af' } }>
              Доступ до POS-системи: обслуговування, кухня або адміністрація
            </Typography>
            <Button
              variant="contained"
              onClick={ handleRightCardClick }
              sx={
                {
                  mt: 3,
                  backgroundColor: '#2563eb',
                  fontWeight: 600,
                  '&:hover': { backgroundColor: '#1d4ed8' },
                }
              }
            >
              Перейти
            </Button>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default Home;
