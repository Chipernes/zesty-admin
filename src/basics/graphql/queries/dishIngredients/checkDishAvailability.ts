import { ApolloError, gql, useLazyQuery } from '@apollo/client';
import { DishAvailability } from '../../../../generated/zesty.types.ts';

const CHECK_DISH_AVAILABILITY = gql`
  query CheckDishAvailability($dishId: String!, $quantity: Float) {
    checkDishAvailability(dishId: $dishId, quantity: $quantity) {
      dishId
      isAvailable
      missingItems {
        itemId
        itemTitle
        itemType
        required
        available
        unit
      }
    }
  }
`;

type ResultType = {
  checkDishAvailability: DishAvailability;
};

type UseCheckDishAvailability = () => {
  check: (dishId: string, quantity?: number) => Promise<DishAvailability | null>;
  loading: boolean;
  error?: ApolloError;
  data: DishAvailability | null;
};

export const useCheckDishAvailability: UseCheckDishAvailability = () => {
  const [execute, { data, loading, error }] = useLazyQuery<ResultType>(CHECK_DISH_AVAILABILITY, {
    fetchPolicy: 'network-only',
  });

  const check = async (dishId: string, quantity: number = 1): Promise<DishAvailability | null> => {
    const result = await execute({ variables: { dishId, quantity } });
    return result.data?.checkDishAvailability || null;
  };

  return {
    check,
    data: data?.checkDishAvailability || null,
    loading,
    error,
  };
};

export default useCheckDishAvailability;
