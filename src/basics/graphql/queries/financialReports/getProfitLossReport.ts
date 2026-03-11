import { ApolloError, gql, useQuery } from '@apollo/client';
import { ProfitLossReport } from '../../../../generated/zesty.types.ts';

const GET_PROFIT_LOSS_REPORT = gql`
  query GetProfitLossReport($periodStart: DateTime!, $periodEnd: DateTime!) {
    getProfitLossReport(periodStart: $periodStart, periodEnd: $periodEnd) {
      totalRevenue
      totalExpenses
      totalSalaries
      grossProfit
      netProfit
      expensesByCategory {
        category
        total
        percentage
      }
      periodStart
      periodEnd
    }
  }
`;

type ResultType = {
  getProfitLossReport: ProfitLossReport;
};

type UseGetProfitLossReport = (periodStart: Date, periodEnd: Date) => {
  loading: boolean;
  error?: ApolloError;
  data: ProfitLossReport | null;
  refetch: () => void;
};

const useGetProfitLossReport: UseGetProfitLossReport = (periodStart, periodEnd) => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_PROFIT_LOSS_REPORT, {
    variables: { periodStart: periodStart.toISOString(), periodEnd: periodEnd.toISOString() },
    fetchPolicy: 'cache-and-network',
  });

  return {
    data: data?.getProfitLossReport || null,
    loading,
    error,
    refetch,
  };
};

export default useGetProfitLossReport;
