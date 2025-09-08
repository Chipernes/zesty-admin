import { Box, Typography, Container } from '@mui/material';
import { useEffect, useState } from 'react';

const AppFooter = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Box
      sx={
        {
          bgcolor: '#111827',
          color: '#d1d5db',
          py: 2,
          borderTop: '1px solid #374151',
        }
      }
    >
      <Container
        maxWidth="xl"
        sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }
      >

        <Typography variant="body2" sx={ { fontWeight: 500 } }>
          © { new Date().getFullYear() } Zesty
        </Typography>

        <Typography variant="body2" sx={ { fontSize: '0.9rem', fontWeight: 500 } }>
          { time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) } · Service
        </Typography>

        <Typography
          variant="body2"
          sx={
            {
              fontWeight: 600,
              color: '#10b981',
            }
          }
        >
          Online
        </Typography>
      </Container>
    </Box>
  );
};

export default AppFooter;
