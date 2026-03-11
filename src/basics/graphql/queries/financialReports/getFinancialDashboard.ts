import { ApolloError, gql, useQuery } from '@apollo/client';
import { FinancialDashboard } from '../../../../generated/zesty.types.ts';

const GET_FINANCIAL_DASHBOARD = gql`
  query GetFinancialDashboard($periodStart: DateTime!, $periodEnd: DateTime!) {
    getFinancialDashboard(periodStart: $periodStart, periodEnd: $periodEnd) {
      totalRevenue
      totalExpenses
      totalSalaries
      netProfit
      totalOrders
      averageOrderValue
      pendingPayments
      pendingPaymentsAmount
    }
  }
`;

type ResultType = {
  getFinancialDashboard: FinancialDashboard;
};

type UseGetFinancialDashboard = (periodStart: Date, periodEnd: Date) => {
  loading: boolean;
  error?: ApolloError;
  data: FinancialDashboard | null;
  refetch: () => void;
};

const useGetFinancialDashboard: UseGetFinancialDashboard = (periodStart, periodEnd) => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_FINANCIAL_DASHBOARD, {
    variables: { periodStart: periodStart.toISOString(), periodEnd: periodEnd.toISOString() },
    fetchPolicy: 'cache-and-network',
  });

  return {
    data: data?.getFinancialDashboard || null,
    loading,
    error,
    refetch,
  };
};

export default useGetFinancialDashboard;
