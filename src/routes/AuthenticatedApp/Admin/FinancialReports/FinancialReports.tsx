import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import PaymentsIcon from '@mui/icons-material/Payments';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Grid from '@mui/material/Grid';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';
import { PieChart } from '@mui/x-charts/PieChart';
import { AdminPageHeader, AdminStatsCard } from '../../../../components/Admin/common';
import { useFinancialReportsData, useChartData } from './FinancialReports.hooks.ts';

const FinancialReports = () => {
  const {
    profitLossReport,
    monthlyData,
    dashboard,
    dailyRevenue,
    loading,
    error,
    periodStart,
    periodEnd,
    selectedYear,
    setPeriodStart,
    setPeriodEnd,
    setSelectedYear,
  } = useFinancialReportsData();

  const { monthlyChartData, dailyChartData, expensesPieData } = useChartData(
    monthlyData,
    dailyRevenue,
    profitLossReport,
  );

  if (error) {
    return (
      <Box>
        <AdminPageHeader title="Фінансові звіти" />
        <Alert severity="error">Помилка завантаження даних: { error.message }</Alert>
      </Box>
    );
  }

  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i);

  return (
    <Box>
      <AdminPageHeader title="Фінансові звіти" />

      { /* Period Selector */ }
      <Paper sx={ { p: 2, mb: 3 } }>
        <Grid container spacing={ 2 } alignItems="center">
          <Grid size={ { xs: 12, sm: 4 } }>
            <TextField
              label="Початок періоду"
              type="date"
              value={ periodStart.toISOString().split('T')[0] }
              onChange={ (e) => setPeriodStart(new Date(e.target.value)) }
              fullWidth
              InputLabelProps={ { shrink: true } }
            />
          </Grid>
          <Grid size={ { xs: 12, sm: 4 } }>
            <TextField
              label="Кінець періоду"
              type="date"
              value={ periodEnd.toISOString().split('T')[0] }
              onChange={ (e) => setPeriodEnd(new Date(e.target.value)) }
              fullWidth
              InputLabelProps={ { shrink: true } }
            />
          </Grid>
          <Grid size={ { xs: 12, sm: 4 } }>
            <TextField
              select
              label="Рік для місячного звіту"
              value={ selectedYear }
              onChange={ (e) => setSelectedYear(Number(e.target.value)) }
              fullWidth
            >
              {
                years.map((year) => (
                  <MenuItem key={ year } value={ year }>{ year }</MenuItem>
                ))
              }
            </TextField>
          </Grid>
        </Grid>
      </Paper>

      {
        loading ? (
          <Box sx={ { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 } }>
            <CircularProgress sx={ { color: '#16a34a' } } />
          </Box>
        ) : (
          <>
            { /* KPI Cards */ }
            <Grid container spacing={ 3 } sx={ { mb: 4 } }>
              <Grid size={ { xs: 12, sm: 6, md: 3 } }>
                <AdminStatsCard
                  title="Дохід"
                  value={ `${(dashboard?.totalRevenue || 0).toFixed(2)} грн` }
                  icon={ <TrendingUpIcon /> }
                  color="success"
                />
              </Grid>
              <Grid size={ { xs: 12, sm: 6, md: 3 } }>
                <AdminStatsCard
                  title="Витрати"
                  value={ `${(dashboard?.totalExpenses || 0).toFixed(2)} грн` }
                  icon={ <TrendingDownIcon /> }
                  color="error"
                />
              </Grid>
              <Grid size={ { xs: 12, sm: 6, md: 3 } }>
                <AdminStatsCard
                  title="Зарплати"
                  value={ `${(dashboard?.totalSalaries || 0).toFixed(2)} грн` }
                  icon={ <PaymentsIcon /> }
                  color="warning"
                />
              </Grid>
              <Grid size={ { xs: 12, sm: 6, md: 3 } }>
                <AdminStatsCard
                  title="Чистий прибуток"
                  value={ `${(dashboard?.netProfit || 0).toFixed(2)} грн` }
                  icon={ <AccountBalanceIcon /> }
                  color="primary"
                />
              </Grid>
            </Grid>

            { /* Additional Stats */ }
            <Grid container spacing={ 3 } sx={ { mb: 4 } }>
              <Grid size={ { xs: 12, sm: 6, md: 3 } }>
                <Paper sx={ { p: 2, textAlign: 'center' } }>
                  <Typography variant="h4" sx={ { fontWeight: 700 } }>
                    { dashboard?.totalOrders || 0 }
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                  Замовлень
                  </Typography>
                </Paper>
              </Grid>
              <Grid size={ { xs: 12, sm: 6, md: 3 } }>
                <Paper sx={ { p: 2, textAlign: 'center' } }>
                  <Typography variant="h4" sx={ { fontWeight: 700 } }>
                    { (dashboard?.averageOrderValue || 0).toFixed(2) } грн
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                  Середній чек
                  </Typography>
                </Paper>
              </Grid>
              <Grid size={ { xs: 12, sm: 6, md: 3 } }>
                <Paper sx={ { p: 2, textAlign: 'center' } }>
                  <Typography variant="h4" sx={ { fontWeight: 700 } }>
                    { dashboard?.pendingPayments || 0 }
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                  Очікують виплати
                  </Typography>
                </Paper>
              </Grid>
              <Grid size={ { xs: 12, sm: 6, md: 3 } }>
                <Paper sx={ { p: 2, textAlign: 'center' } }>
                  <Typography variant="h4" sx={ { fontWeight: 700 } }>
                    { (dashboard?.pendingPaymentsAmount || 0).toFixed(2) } грн
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                  Сума до виплати
                  </Typography>
                </Paper>
              </Grid>
            </Grid>

            { /* Charts Row 1 */ }
            <Grid container spacing={ 3 } sx={ { mb: 3 } }>
              <Grid size={ { xs: 12, md: 6 } }>
                <Paper sx={ { p: 3 } }>
                  <Typography variant="h6" sx={ { mb: 2, fontWeight: 600 } }>
                  Прибутки та збитки по місяцях
                  </Typography>
                  {
                    monthlyChartData ? (
                      <BarChart
                        xAxis={ [{ scaleType: 'band', data: monthlyChartData.labels }] }
                        series={
                          [
                            { data: monthlyChartData.revenue, label: 'Доходи', color: '#22c55e' },
                            { data: monthlyChartData.expenses, label: 'Витрати', color: '#ef4444' },
                            { data: monthlyChartData.profit, label: 'Прибуток', color: '#3b82f6' },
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
                  Витрати за категоріями
                  </Typography>
                  {
                    expensesPieData.length > 0 ? (
                      <PieChart
                        series={
                          [
                            {
                              data: expensesPieData,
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
            </Grid>

            { /* Charts Row 2 */ }
            <Grid container spacing={ 3 }>
              <Grid size={ { xs: 12 } }>
                <Paper sx={ { p: 3 } }>
                  <Typography variant="h6" sx={ { mb: 2, fontWeight: 600 } }>
                  Доходи vs Витрати (по днях)
                  </Typography>
                  {
                    dailyChartData ? (
                      <LineChart
                        xAxis={ [{ scaleType: 'band', data: dailyChartData.labels }] }
                        series={
                          [
                            { data: dailyChartData.revenue, label: 'Доходи', color: '#22c55e' },
                            { data: dailyChartData.expenses, label: 'Витрати', color: '#ef4444' },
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
            </Grid>
          </>
        )
      }
    </Box>
  );
};

export default FinancialReports;
