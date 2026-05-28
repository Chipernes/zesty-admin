import { ApolloError, gql, useQuery } from '@apollo/client';
import { useMemo } from 'react';
import { Ingredient } from '../../../../generated/zesty.types.ts';

const GET_ALL_INGREDIENTS = gql`
  query FindAllIngredients {
    findAllIngredients {
      _id
      title
      unit
      stock
      minStockLevel
      costPerUnit
      isAllergic
      photo
      receivedDate
      expiryDate
      storageConditions
      supplier
      batchNote
      created
      updated
    }
  }
`;

type ResultType = {
  findAllIngredients: Ingredient[];
};

type UseGetAllIngredients = () => {
  loading: boolean;
  error?: ApolloError;
  data: Ingredient[];
  refetch: () => void;
};

const useGetAllIngredients: UseGetAllIngredients = () => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_ALL_INGREDIENTS, {
    fetchPolicy: 'cache-and-network',
  });

  const memoizedData = useMemo(
    () => data?.findAllIngredients || [],
    [data?.findAllIngredients],
  );

  return {
    data: memoizedData,
    loading,
    error,
    refetch,
  };
};

export default useGetAllIngredients;
