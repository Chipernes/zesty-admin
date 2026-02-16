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
  primary: '#2563eb',
  success: '#16a34a',
  warning: '#d97706',
  error: '#dc2626',
};

const bgColorMap = {
  primary: '#eff6ff',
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
        }
      }
    >
      <Box sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' } }>
        <Box>
          <Typography variant="body2" color="text.secondary" sx={ { mb: 1 } }>
            { title }
          </Typography>
          <Typography variant="h4" sx={ { fontWeight: 700, color: '#111827' } }>
            { value }
          </Typography>
        </Box>
        <Box
          sx={
            {
              p: 1.5,
              borderRadius: 2,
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
          <Box sx={ { display: 'flex', alignItems: 'center', mt: 2, gap: 0.5 } }>
            {
              trend.isPositive ? (
                <TrendingUpIcon sx={ { fontSize: 18, color: '#16a34a' } } />
              ) : (
                <TrendingDownIcon sx={ { fontSize: 18, color: '#dc2626' } } />
              )
            }
            <Typography
              variant="body2"
              sx={ { color: trend.isPositive ? '#16a34a' : '#dc2626', fontWeight: 500 } }
            >
              { trend.isPositive ? '+' : '' }{ trend.value }%
            </Typography>
            <Typography variant="body2" color="text.secondary">
            vs. минулий період
            </Typography>
          </Box>
        )
      }
    </Paper>
  );
};

export default AdminStatsCard;
