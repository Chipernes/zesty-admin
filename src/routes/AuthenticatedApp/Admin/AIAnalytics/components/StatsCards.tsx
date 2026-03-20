import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import WarningIcon from '@mui/icons-material/Warning';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import type { ProfitabilityStats } from '../../../../../generated/zesty.types';

type StatsCardsProps = {
  stats: ProfitabilityStats;
};

const formatCurrency = (value: number): string => {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M грн`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K грн`;
  }
  return `${value.toFixed(0)} грн`;
};

export const StatsCards = ({ stats }: StatsCardsProps) => {
  const cards = [
    {
      title: 'Загальний дохід',
      value: formatCurrency(stats.totalRevenue),
      icon: <AttachMoneyIcon />,
      bgColor: 'primary.main',
    },
    {
      title: 'Загальний прибуток',
      value: formatCurrency(stats.totalProfit),
      icon: <TrendingUpIcon />,
      bgColor: 'success.main',
    },
    {
      title: 'Середня маржа',
      value: `${stats.averageMarginPercent.toFixed(1)}%`,
      icon: stats.averageMarginPercent >= 40 ? <TrendingUpIcon /> : <TrendingDownIcon />,
      bgColor: stats.averageMarginPercent >= 40 ? 'success.main' : 'warning.main',
    },
    {
      title: 'Всього страв',
      value: stats.totalDishes.toString(),
      icon: <RestaurantMenuIcon />,
      bgColor: 'info.main',
    },
    {
      title: 'Висока маржа (>50%)',
      value: stats.highMarginDishesCount.toString(),
      icon: <CheckCircleIcon />,
      bgColor: 'success.main',
    },
    {
      title: 'Низька маржа (<25%)',
      value: stats.lowMarginDishesCount.toString(),
      icon: <WarningIcon />,
      bgColor: stats.lowMarginDishesCount > 0 ? 'error.main' : 'success.main',
    },
  ];

  return (
    <Grid container spacing={ 2 }>
      {
        cards.map((card, index) => (
          <Grid item xs={ 12 } sm={ 6 } md={ 4 } lg={ 2 } key={ index }>
            <Card
              sx={
                {
                  height: '100%',
                  bgcolor: card.bgColor,
                  transition: 'transform 0.2s',
                  '&:hover': { transform: 'scale(1.02)' },
                }
              }
            >
              <CardContent>
                <Box sx={ { display: 'flex', alignItems: 'center', gap: 1, mb: 1 } }>
                  <Box sx={ { color: 'white' } }>{ card.icon }</Box>
                  <Typography variant="caption" sx={ { color: 'rgba(255,255,255,0.85)' } }>
                    { card.title }
                  </Typography>
                </Box>
                <Typography variant="h5" fontWeight="bold" sx={ { color: 'white' } }>
                  { card.value }
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))
      }
    </Grid>
  );
};
