import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { ReactNode } from 'react';

type AdminStatsCardProps = {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: 'primary' | 'success' | 'warning' | 'error';
};

const colorMap = {
  primary: '#16a34a',
  success: '#16a34a',
  warning: '#d97706',
  error: '#dc2626',
};

const bgColorMap = {
  primary: '#f0fdf4',
  success: '#f0fdf4',
  warning: '#fffbeb',
  error: '#fef2f2',
};

const AdminStatsCard = ({
  title,
  value,
  icon,
  trend,
  color = 'primary',
}: AdminStatsCardProps) => {
  return (
    <Paper
      sx={
        {
          p: 3,
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          borderRadius: 3,
          border: '1px solid #e2e8f0',
          boxShadow: 'none',
          transition: 'all 0.2s ease',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            borderColor: '#cbd5e1',
          },
        }
      }
    >
      <Box sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' } }>
        <Box>
          <Typography
            variant="body2"
            sx={
              {
                mb: 1,
                color: '#64748b',
                fontWeight: 500,
                fontSize: '0.85rem',
              }
            }
          >
            { title }
          </Typography>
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
            { value }
          </Typography>
        </Box>
        <Box
          sx={
            {
              p: 1.5,
              borderRadius: 2.5,
              backgroundColor: bgColorMap[color],
              color: colorMap[color],
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }
          }
        >
          { icon }
        </Box>
      </Box>
      {
        trend && (
          <Box sx={ { display: 'flex', alignItems: 'center', mt: 2.5, gap: 0.5 } }>
            {
              trend.isPositive ? (
                <TrendingUpIcon sx={ { fontSize: 18, color: '#16a34a' } } />
              ) : (
                <TrendingDownIcon sx={ { fontSize: 18, color: '#dc2626' } } />
              )
            }
            <Typography
              variant="body2"
              sx={
                {
                  color: trend.isPositive ? '#16a34a' : '#dc2626',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                }
              }
            >
              { trend.isPositive ? '+' : '' }{ trend.value }%
            </Typography>
            <Typography variant="body2" sx={ { color: '#94a3b8', fontSize: '0.85rem' } }>
              vs. минулий період
            </Typography>
          </Box>
        )
      }
    </Paper>
  );
};

export default AdminStatsCard;
