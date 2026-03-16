import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PeopleIcon from '@mui/icons-material/People';
import ReceiptIcon from '@mui/icons-material/Receipt';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import TableRestaurantIcon from '@mui/icons-material/TableRestaurant';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { BarChart } from '@mui/x-charts/BarChart';
import { PieChart } from '@mui/x-charts/PieChart';
import { AdminStatsCard, AdminPageHeader } from '../../../../components/Admin/common';
import { useAnalyticsData } from './Analytics.hooks.ts';

const Analytics = () => {
  const { loading, stats, ordersByStatus, revenueByDay } = useAnalyticsData();

  if (loading) {
    return (
      <Box sx={ { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 } }>
        <CircularProgress sx={ { color: '#16a34a' } } />
      </Box>
    );
  }

  return (
    <Box>
      <AdminPageHeader title="Аналітика" />

      <Grid container spacing={ 3 } sx={ { mb: 4 } }>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Всього замовлень"
            value={ stats.totalOrders }
            icon={ <ShoppingCartIcon /> }
            color="primary"
          />
        </Grid>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Завершених замовлень"
            value={ stats.completedOrders }
            icon={ <ReceiptIcon /> }
            color="success"
          />
        </Grid>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Загальний виторг"
            value={ `${stats.totalRevenue.toFixed(2)} грн` }
            icon={ <AttachMoneyIcon /> }
            color="success"
          />
        </Grid>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Середній чек"
            value={ `${stats.averageCheck.toFixed(2)} грн` }
            icon={ <AttachMoneyIcon /> }
            color="warning"
          />
        </Grid>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Кількість страв"
            value={ stats.totalDishes }
            icon={ <RestaurantIcon /> }
            color="primary"
          />
        </Grid>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Кількість співробітників"
            value={ stats.totalStaff }
            icon={ <PeopleIcon /> }
            color="primary"
          />
        </Grid>
      </Grid>

      <Grid container spacing={ 3 }>
        <Grid size={ { xs: 12, md: 6 } }>
          <Paper sx={ { p: 3 } }>
            <Typography variant="h6" sx={ { mb: 2, fontWeight: 600 } }>
              Статуси замовлень
            </Typography>
            {
              ordersByStatus.length > 0 ? (
                <PieChart
                  series={
                    [
                      {
                        data: ordersByStatus,
                        highlightScope: { fade: 'global', highlight: 'item' },
                        innerRadius: 30,
                        outerRadius: 100,
                        paddingAngle: 2,
                        cornerRadius: 5,
                      },
                    ]
                  }
                  height={ 300 }
                />
              ) : (
                <Box sx={ { display: 'flex', justifyContent: 'center', alignItems: 'center', height: 300 } }>
                  <Typography color="text.secondary">Немає даних</Typography>
                </Box>
              )
            }
          </Paper>
        </Grid>
        <Grid size={ { xs: 12, md: 6 } }>
          <Paper sx={ { p: 3 } }>
            <Typography variant="h6" sx={ { mb: 2, fontWeight: 600 } }>
              Виторг за останні 7 днів
            </Typography>
            {
              revenueByDay.length > 0 ? (
                <BarChart
                  xAxis={ [{ scaleType: 'band', data: revenueByDay.map((d) => d.date) }] }
                  series={ [{ data: revenueByDay.map((d) => d.revenue), label: 'Виторг (грн)' }] }
                  height={ 300 }
                  colors={ ['#16a34a'] }
                />
              ) : (
                <Box sx={ { display: 'flex', justifyContent: 'center', alignItems: 'center', height: 300 } }>
                  <Typography color="text.secondary">Немає даних</Typography>
                </Box>
              )
            }
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={ 3 } sx={ { mt: 1 } }>
        <Grid size={ { xs: 12 } }>
          <Paper sx={ { p: 3 } }>
            <Typography variant="h6" sx={ { mb: 2, fontWeight: 600 } }>
              Загальна інформація
            </Typography>
            <Grid container spacing={ 2 }>
              <Grid size={ { xs: 6, sm: 4, md: 2 } }>
                <Box sx={ { textAlign: 'center' } }>
                  <TableRestaurantIcon sx={ { fontSize: 40, color: '#16a34a', mb: 1 } } />
                  <Typography variant="h5" sx={ { fontWeight: 700 } }>
                    { stats.totalTables }
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Столів
                  </Typography>
                </Box>
              </Grid>
              <Grid size={ { xs: 6, sm: 4, md: 2 } }>
                <Box sx={ { textAlign: 'center' } }>
                  <PeopleIcon sx={ { fontSize: 40, color: '#16a34a', mb: 1 } } />
                  <Typography variant="h5" sx={ { fontWeight: 700 } }>
                    { stats.totalStaff }
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Співробітників
                  </Typography>
                </Box>
              </Grid>
              <Grid size={ { xs: 6, sm: 4, md: 2 } }>
                <Box sx={ { textAlign: 'center' } }>
                  <RestaurantIcon sx={ { fontSize: 40, color: '#d97706', mb: 1 } } />
                  <Typography variant="h5" sx={ { fontWeight: 700 } }>
                    { stats.totalDishes }
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Страв у меню
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Analytics;
