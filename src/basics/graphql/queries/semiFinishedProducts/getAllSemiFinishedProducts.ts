import { ApolloError, gql, useQuery } from '@apollo/client';
import { useMemo } from 'react';
import { SemiFinishedProduct } from '../../../../generated/zesty.types.ts';

const GET_ALL_SEMI_FINISHED_PRODUCTS = gql`
  query SemiFinishedProducts {
    semiFinishedProducts {
      _id
      title
      description
      unit
      stock
      productionDate
      expiryDate
      shelfLifeHours
      storageConditions
      recipe {
        ingredient
        quantity
      }
      outputQuantity
      photo
      created
      updated
    }
  }
`;

type ResultType = {
  semiFinishedProducts: SemiFinishedProduct[];
};

type UseGetAllSemiFinishedProducts = () => {
  loading: boolean;
  error?: ApolloError;
  data: SemiFinishedProduct[];
  refetch: () => void;
};

const useGetAllSemiFinishedProducts: UseGetAllSemiFinishedProducts = () => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_ALL_SEMI_FINISHED_PRODUCTS, {
    fetchPolicy: 'cache-and-network',
  });

  const memoizedData = useMemo(
    () => data?.semiFinishedProducts || [],
    [data?.semiFinishedProducts],
  );

  return {
    data: memoizedData,
    loading,
    error,
    refetch,
  };
};

export default useGetAllSemiFinishedProducts;
