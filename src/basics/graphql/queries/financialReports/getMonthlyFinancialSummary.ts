import { ApolloError, gql, useQuery } from '@apollo/client';
import { MonthlyFinancialSummary } from '../../../../generated/zesty.types.ts';

const GET_MONTHLY_FINANCIAL_SUMMARY = gql`
  query GetMonthlyFinancialSummary($year: Int!) {
    getMonthlyFinancialSummary(year: $year) {
      year
      month
      monthName
      totalRevenue
      totalExpenses
      totalSalaries
      netProfit
      profitMargin
    }
  }
`;

type ResultType = {
  getMonthlyFinancialSummary: MonthlyFinancialSummary[];
};

type UseGetMonthlyFinancialSummary = (year: number) => {
  loading: boolean;
  error?: ApolloError;
  data: MonthlyFinancialSummary[];
  refetch: () => void;
};

const useGetMonthlyFinancialSummary: UseGetMonthlyFinancialSummary = (year) => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_MONTHLY_FINANCIAL_SUMMARY, {
    variables: { year },
    fetchPolicy: 'cache-and-network',
  });

  return {
    data: data?.getMonthlyFinancialSummary || [],
    loading,
    error,
    refetch,
  };
};

export default useGetMonthlyFinancialSummary;
