import {
  Restaurant as RestaurantIcon,
  People as PeopleIcon,
  ArrowForward as ArrowIcon,
} from '@mui/icons-material';
import { Box, Card, CardContent, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useCurrentUserState } from '../../../contexts/user';
import { UserRole } from '../../../generated/zesty.types';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useCurrentUserState();

  const handleRightCardClick = () => {
    if (user?.role === UserRole.SERVICE) navigate('/service');
    else if (user?.role === UserRole.COOK) navigate('/kitchen');
    else if (user?.role === UserRole.BAR) navigate('/bar');
    else navigate('/administration');
  };

  return (
    <Box
      sx={
        {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flex: 1,
          background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #bbf7d0 100%)',
          minHeight: 'calc(100vh - 140px)',
          p: 4,
        }
      }
    >
      <Box
        sx={
          {
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
            gap: 4,
            width: '100%',
            maxWidth: 900,
          }
        }
      >
        <Card
          sx={
            {
              borderRadius: 4,
              border: '1px solid #e2e8f0',
              boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
              transition: 'all 0.3s ease',
              overflow: 'visible',
              '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: '0 16px 48px rgba(22, 163, 74, 0.15)',
              },
            }
          }
        >
          <CardContent
            sx={
              {
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: 320,
                textAlign: 'center',
                p: 4,
              }
            }
          >
            <Box
              sx={
                {
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 3,
                  boxShadow: '0 8px 24px rgba(22, 163, 74, 0.25)',
                }
              }
            >
              <RestaurantIcon sx={ { fontSize: 36, color: '#fff' } } />
            </Box>
            <Typography
              variant="h5"
              sx={
                {
                  fontWeight: 700,
                  color: '#1e293b',
                  mb: 1.5,
                }
              }
            >
              Клієнтський Вебсайт
            </Typography>
            <Typography
              variant="body2"
              sx={
                {
                  color: '#64748b',
                  mb: 3,
                  lineHeight: 1.6,
                }
              }
            >
              Перейти на сайт для клієнтів з меню, замовленнями та доставкою
            </Typography>
            <Button
              variant="contained"
              endIcon={ <ArrowIcon /> }
              onClick={ () => window.open('https://zesty-client.vercel.app/', '_blank') }
              sx={
                {
                  background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                  boxShadow: '0 4px 14px rgba(22, 163, 74, 0.3)',
                  px: 4,
                  py: 1.5,
                  fontWeight: 600,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #15803d 0%, #16a34a 100%)',
                    boxShadow: '0 6px 20px rgba(22, 163, 74, 0.4)',
                  },
                }
              }
            >
              Перейти на сайт
            </Button>
          </CardContent>
        </Card>

        <Card
          sx={
            {
              borderRadius: 4,
              border: '1px solid #e2e8f0',
              boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
              transition: 'all 0.3s ease',
              overflow: 'visible',
              '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: '0 16px 48px rgba(59, 130, 246, 0.15)',
              },
            }
          }
        >
          <CardContent
            sx={
              {
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: 320,
                textAlign: 'center',
                p: 4,
              }
            }
          >
            <Box
              sx={
                {
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 3,
                  boxShadow: '0 8px 24px rgba(59, 130, 246, 0.25)',
                }
              }
            >
              <PeopleIcon sx={ { fontSize: 36, color: '#fff' } } />
            </Box>
            <Typography
              variant="h5"
              sx={
                {
                  fontWeight: 700,
                  color: '#1e293b',
                  mb: 1.5,
                }
              }
            >
              Портал Персоналу
            </Typography>
            <Typography
              variant="body2"
              sx={
                {
                  color: '#64748b',
                  mb: 3,
                  lineHeight: 1.6,
                }
              }
            >
              Доступ до POS-системи: обслуговування, кухня або адміністрація
            </Typography>
            <Button
              variant="contained"
              endIcon={ <ArrowIcon /> }
              onClick={ handleRightCardClick }
              sx={
                {
                  background: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
                  boxShadow: '0 4px 14px rgba(59, 130, 246, 0.3)',
                  px: 4,
                  py: 1.5,
                  fontWeight: 600,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
                    boxShadow: '0 6px 20px rgba(59, 130, 246, 0.4)',
                  },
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
