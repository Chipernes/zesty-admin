import { ApolloError, gql, useQuery } from '@apollo/client';
import { DailyRevenueItem } from '../../../../generated/zesty.types.ts';

const GET_DAILY_REVENUE = gql`
  query GetDailyRevenue($periodStart: DateTime!, $periodEnd: DateTime!) {
    getDailyRevenue(periodStart: $periodStart, periodEnd: $periodEnd) {
      date
      revenue
      expenses
      ordersCount
    }
  }
`;

type ResultType = {
  getDailyRevenue: DailyRevenueItem[];
};

type UseGetDailyRevenue = (periodStart: Date, periodEnd: Date) => {
  loading: boolean;
  error?: ApolloError;
  data: DailyRevenueItem[];
  refetch: () => void;
};

const useGetDailyRevenue: UseGetDailyRevenue = (periodStart, periodEnd) => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_DAILY_REVENUE, {
    variables: { periodStart: periodStart.toISOString(), periodEnd: periodEnd.toISOString() },
    fetchPolicy: 'cache-and-network',
  });

  return {
    data: data?.getDailyRevenue || [],
    loading,
    error,
    refetch,
  };
};

export default useGetDailyRevenue;
