import { ApolloError, gql, useQuery } from '@apollo/client';
import { OrderDish } from '../../../../generated/zesty.types.ts';

const GET_ALL_ORDER_DISHES = gql`
  query FindAllOrderDishes {
    findAllOrderDishes {
      _id
      order {
        _id
      }
      dish {
        _id
        title
      }
      staff {
        _id
        firstName
        lastName
      }
      status
      quantity
      price
      paymentMethod
      created
      updated
    }
  }
`;

type ResultType = {
  findAllOrderDishes: OrderDish[];
};

type UseGetAllOrderDishes = () => {
  loading: boolean;
  error?: ApolloError;
  data: OrderDish[];
  refetch: () => void;
};

const useGetAllOrderDishes: UseGetAllOrderDishes = () => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_ALL_ORDER_DISHES, {
    fetchPolicy: 'cache-and-network',
  });

  return {
    data: data?.findAllOrderDishes || [],
    loading,
    error,
    refetch,
  };
};

export default useGetAllOrderDishes;
