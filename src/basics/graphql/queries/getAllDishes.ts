import { ApolloError, gql, useQuery } from '@apollo/client';

const GET_ALL_DISHES = gql`
  query Hello {
    hello
  }
`;

type ResultType = {
  hello: string;
};

type UseGetAllDishes = () => {
  loading: boolean;
  error?: ApolloError;
  data: string;
};

const useGetAllDishes: UseGetAllDishes = () => {
  const { data, loading, error } = useQuery<ResultType>(GET_ALL_DISHES);

  return {
    data: data?.hello || '',
    loading,
    error,
  };
};

export default useGetAllDishes;
