import { ApolloError, gql, useQuery } from '@apollo/client';
import { useMemo } from 'react';
import { Dish } from '../../../../generated/zesty.types.ts';

const GET_ALL_DISHES = gql`
  query FindAllDishes {
    findAllDishes {
      _id
      title
      description
      price
      photo
      status
      created
      menu {
        _id
        title
        type
      }
    }
  }
`;

type ResultType = {
  findAllDishes: Dish[];
};

type UseGetAllDishes = () => {
  loading: boolean;
  error?: ApolloError;
  data: Dish[];
  refetch: () => void;
};

const useGetAllDishes: UseGetAllDishes = () => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_ALL_DISHES, {
    fetchPolicy: 'cache-and-network',
  });

  const memoizedData = useMemo(
    () => data?.findAllDishes || [],
    [data?.findAllDishes],
  );

  return {
    data: memoizedData,
    loading,
    error,
    refetch,
  };
};

export default useGetAllDishes;
