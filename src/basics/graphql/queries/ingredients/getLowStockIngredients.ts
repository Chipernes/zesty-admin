import { ApolloError, gql, useQuery } from '@apollo/client';
import { Ingredient } from '../../../../generated/zesty.types.ts';

const GET_LOW_STOCK_INGREDIENTS = gql`
  query FindLowStockIngredients {
    findLowStockIngredients {
      _id
      title
      unit
      stock
      minStockLevel
      costPerUnit
      isAllergic
    }
  }
`;

type ResultType = {
  findLowStockIngredients: Ingredient[];
};

type UseGetLowStockIngredients = () => {
  loading: boolean;
  error?: ApolloError;
  data: Ingredient[];
  refetch: () => void;
};

const useGetLowStockIngredients: UseGetLowStockIngredients = () => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_LOW_STOCK_INGREDIENTS, {
    fetchPolicy: 'cache-and-network',
  });

  return {
    data: data?.findLowStockIngredients || [],
    loading,
    error,
    refetch,
  };
};

export default useGetLowStockIngredients;
