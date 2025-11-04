import { ApolloError, gql, useQuery } from '@apollo/client';
import { Order } from '../../../../generated/zesty.types.ts';

const GET_ORDER_BY_ID = gql`
  query FindOneOrder($id: String!) {
    findOneOrder(id: $id) {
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
      completed
    }
  }
`;

type ResultType = {
  findOneOrder: Order;
};

type UseGetOrderById = (id: string) => {
  loading: boolean;
  error?: ApolloError;
  data: Order | null;
  refetch: () => void;
};

const useGetOrderById: UseGetOrderById = (id) => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_ORDER_BY_ID, {
    variables: { id },
    fetchPolicy: 'cache-and-network',
    skip: !id,
  });

  return {
    data: data?.findOneOrder || null,
    loading,
    error,
    refetch,
  };
};

export default useGetOrderById;
