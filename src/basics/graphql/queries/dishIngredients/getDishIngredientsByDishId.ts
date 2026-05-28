import { ApolloError, gql, useQuery, useLazyQuery } from '@apollo/client';
import { useMemo } from 'react';
import { DishIngredient } from '../../../../generated/zesty.types.ts';

const GET_DISH_INGREDIENTS_BY_DISH_ID = gql`
  query FindDishIngredientsByDishId($dishId: String!) {
    findDishIngredientsByDishId(dishId: $dishId) {
      _id
      quantity
      ingredient {
        _id
        title
        unit
        stock
      }
      semiFinishedProduct {
        _id
        title
        unit
        stock
      }
    }
  }
`;

type ResultType = {
  findDishIngredientsByDishId: DishIngredient[];
};

type UseGetDishIngredientsByDishId = (dishId: string) => {
  loading: boolean;
  error?: ApolloError;
  data: DishIngredient[];
  refetch: () => void;
};

export const useGetDishIngredientsByDishId: UseGetDishIngredientsByDishId = (dishId: string) => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_DISH_INGREDIENTS_BY_DISH_ID, {
    variables: { dishId },
    skip: !dishId,
    fetchPolicy: 'cache-and-network',
  });

  const memoizedData = useMemo(
    () => data?.findDishIngredientsByDishId || [],
    [data?.findDishIngredientsByDishId],
  );

  return {
    data: memoizedData,
    loading,
    error,
    refetch,
  };
};

export const useLazyGetDishIngredientsByDishId = () => {
  const [execute, { data, loading, error }] = useLazyQuery<ResultType>(GET_DISH_INGREDIENTS_BY_DISH_ID, {
    fetchPolicy: 'network-only',
  });

  const fetch = (dishId: string) => execute({ variables: { dishId } });

  const memoizedData = useMemo(
    () => data?.findDishIngredientsByDishId || [],
    [data?.findDishIngredientsByDishId],
  );

  return {
    fetch,
    data: memoizedData,
    loading,
    error,
  };
};

export default useGetDishIngredientsByDishId;
