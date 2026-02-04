import { ApolloError, gql, useQuery } from '@apollo/client';
import { Order } from '../../../../generated/zesty.types.ts';

const GET_ALL_ORDERS = gql`
  query FindAllOrders {
    findAllOrders {
      _id
      staff {
        _id
        firstName
        lastName
      }
      table {
        _id
        number
        name
      }
      status
      totalPrice
      paymentMethod
      created
      updated
    }
  }
`;

type ResultType = {
  findAllOrders: Order[];
};

type UseGetAllOrders = (options?: { pollInterval?: number }) => {
  loading: boolean;
  error?: ApolloError;
  data: Order[];
  refetch: () => void;
};

const useGetAllOrders: UseGetAllOrders = (options = {}) => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_ALL_ORDERS, {
    fetchPolicy: 'cache-and-network',
    pollInterval: options.pollInterval,
  });

  return {
    data: data?.findAllOrders || [],
    loading,
    error,
    refetch,
  };
};

export default useGetAllOrders;
