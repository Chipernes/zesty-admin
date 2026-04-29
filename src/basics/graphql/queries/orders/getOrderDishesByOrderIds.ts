import { ApolloError, gql, useQuery } from '@apollo/client';
import { OrderDish } from '../../../../generated/zesty.types.ts';

const GET_ORDER_DISHES_BY_ORDER_IDS = gql`
  query FindOrderDishesByOrderIds($orderIds: [String!]!) {
    findOrderDishesByOrderIds(orderIds: $orderIds) {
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
  findOrderDishesByOrderIds: OrderDish[];
};

type UseGetOrderDishesByOrderIds = (orderIds: string[]) => {
  loading: boolean;
  error?: ApolloError;
  data: OrderDish[];
  refetch: () => void;
};

const useGetOrderDishesByOrderIds: UseGetOrderDishesByOrderIds = (orderIds) => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_ORDER_DISHES_BY_ORDER_IDS, {
    variables: { orderIds },
    fetchPolicy: 'cache-and-network',
    skip: orderIds.length === 0,
  });

  return {
    data: data?.findOrderDishesByOrderIds || [],
    loading,
    error,
    refetch,
  };
};

export default useGetOrderDishesByOrderIds;
