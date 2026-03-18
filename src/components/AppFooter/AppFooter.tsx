import CircleIcon from '@mui/icons-material/Circle';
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
      component="footer"
      sx={
        {
          bgcolor: '#ffffff',
          borderTop: '1px solid #e2e8f0',
          py: 2,
        }
      }
    >
      <Container
        maxWidth="xl"
        sx={
          {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 1,
          }
        }
      >
        <Typography variant="body2" sx={ { color: '#94a3b8', fontWeight: 500 } }>
          { new Date().getFullYear() } Zesty Restaurant Management
        </Typography>

        <Box sx={ { display: 'flex', alignItems: 'center', gap: 3 } }>
          <Typography
            variant="body2"
            sx={
              {
                color: '#64748b',
                fontWeight: 500,
                fontFamily: 'monospace',
                fontSize: '0.85rem',
              }
            }
          >
            { time.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) }
          </Typography>

          <Box sx={ { display: 'flex', alignItems: 'center', gap: 0.75 } }>
            <CircleIcon sx={ { fontSize: 8, color: '#22c55e' } } />
            <Typography
              variant="body2"
              sx={ { color: '#22c55e', fontWeight: 600, fontSize: '0.8rem' } }
            >
              Online
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default AppFooter;
