import { useState, useMemo } from 'react';
import useGetDailyRevenue from '../../../../basics/graphql/queries/financialReports/getDailyRevenue.ts';
import useGetFinancialDashboard from '../../../../basics/graphql/queries/financialReports/getFinancialDashboard.ts';
import useGetMonthlyFinancialSummary from '../../../../basics/graphql/queries/financialReports/getMonthlyFinancialSummary.ts';
import useGetProfitLossReport from '../../../../basics/graphql/queries/financialReports/getProfitLossReport.ts';

export const useFinancialReportsData = () => {
  const [periodStart, setPeriodStart] = useState<Date>(() => {
    const now = new Date();
    return new Date(Date.UTC(now.getFullYear(), now.getMonth(), 1, 0, 0, 0));
  });

  const [periodEnd, setPeriodEnd] = useState<Date>(() => {
    const now = new Date();
    return new Date(Date.UTC(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59));
  });

  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());

  const {
    data: profitLossReport,
    loading: plLoading,
    error: plError,
  } = useGetProfitLossReport(periodStart, periodEnd);

  const {
    data: monthlyData,
    loading: monthlyLoading,
    error: monthlyError,
  } = useGetMonthlyFinancialSummary(selectedYear);

  const {
    data: dashboard,
    loading: dashboardLoading,
    error: dashboardError,
  } = useGetFinancialDashboard(periodStart, periodEnd);

  const {
    data: dailyRevenue,
    loading: dailyLoading,
    error: dailyError,
  } = useGetDailyRevenue(periodStart, periodEnd);

  const loading = plLoading || monthlyLoading || dashboardLoading || dailyLoading;
  const error = plError || monthlyError || dashboardError || dailyError;

  return {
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
  };
};

export const useChartData = (
  monthlyData: ReturnType<typeof useGetMonthlyFinancialSummary>['data'],
  dailyRevenue: ReturnType<typeof useGetDailyRevenue>['data'],
  profitLossReport: ReturnType<typeof useGetProfitLossReport>['data'],
) => {
  const monthlyChartData = useMemo(() => {
    if (!monthlyData || monthlyData.length === 0) return null;

    return {
      labels: monthlyData.map((m) => m.monthName),
      revenue: monthlyData.map((m) => m.totalRevenue),
      expenses: monthlyData.map((m) => m.totalExpenses),
      profit: monthlyData.map((m) => m.netProfit),
    };
  }, [monthlyData]);

  const dailyChartData = useMemo(() => {
    if (!dailyRevenue || dailyRevenue.length === 0) return null;

    return {
      labels: dailyRevenue.map((d) => d.date),
      revenue: dailyRevenue.map((d) => d.revenue),
      expenses: dailyRevenue.map((d) => d.expenses),
    };
  }, [dailyRevenue]);

  const expensesPieData = useMemo(() => {
    if (!profitLossReport?.expensesByCategory) return [];

    const categoryLabels: Record<string, string> = {
      RENT: 'Оренда',
      UTILITIES: 'Комунальні',
      INGREDIENTS: 'Продукти',
      MARKETING: 'Маркетинг',
      EQUIPMENT_MAINTENANCE: 'Обладнання',
      SALARIES: 'Зарплати',
      OTHER: 'Інше',
    };

    return profitLossReport.expensesByCategory.map((item, index) => ({
      id: index,
      value: item.total,
      label: categoryLabels[item.category] || item.category,
    }));
  }, [profitLossReport]);

  return {
    monthlyChartData,
    dailyChartData,
    expensesPieData,
  };
};
