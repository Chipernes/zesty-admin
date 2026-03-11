import { ApolloError, gql, useQuery } from '@apollo/client';
import {
  OrderFilterInput,
  PaginatedOrderResponse,
  PaginationInput,
} from '../../../../generated/zesty.types.ts';

const GET_ALL_ORDERS_PAGINATED = gql`
  query FindAllOrdersPaginated($filter: OrderFilterInput, $pagination: PaginationInput) {
    findAllOrdersPaginated(filter: $filter, pagination: $pagination) {
      items {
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
          section
        }
        status
        totalPrice
        paymentMethod
        created
        updated
      }
      meta {
        total
        page
        limit
        totalPages
        hasNextPage
        hasPrevPage
      }
    }
  }
`;

type ResultType = {
  findAllOrdersPaginated: PaginatedOrderResponse;
};

type UseGetAllOrdersPaginated = (
  filter?: OrderFilterInput,
  pagination?: PaginationInput,
  options?: { pollInterval?: number },
) => {
  loading: boolean;
  error?: ApolloError;
  data: PaginatedOrderResponse | null;
  refetch: () => void;
};

const useGetAllOrdersPaginated: UseGetAllOrdersPaginated = (filter, pagination, options = {}) => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_ALL_ORDERS_PAGINATED, {
    fetchPolicy: 'cache-and-network',
    pollInterval: options.pollInterval,
    variables: { filter, pagination },
  });

  return {
    data: data?.findAllOrdersPaginated || null,
    loading,
    error,
    refetch,
  };
};

export default useGetAllOrdersPaginated;
