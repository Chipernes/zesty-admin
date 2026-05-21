import { ApolloError, gql, useQuery } from '@apollo/client';
import {
  ExpenseFilterInput,
  PaginatedExpenseResponse,
  PaginationInput,
} from '../../../../generated/zesty.types.ts';

const GET_ALL_EXPENSES_PAGINATED = gql`
  query FindAllExpensesPaginated($filter: ExpenseFilterInput, $pagination: PaginationInput) {
    findAllExpensesPaginated(filter: $filter, pagination: $pagination) {
      items {
        _id
        category
        amount
        description
        date
        supplier
        invoiceNumber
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
      stats {
        thisMonthTotal
        topCategory
      }
    }
  }
`;

type ResultType = {
  findAllExpensesPaginated: PaginatedExpenseResponse;
};

type UseGetAllExpensesPaginated = (
  filter?: ExpenseFilterInput,
  pagination?: PaginationInput,
) => {
  loading: boolean;
  error?: ApolloError;
  data: PaginatedExpenseResponse | null;
  refetch: () => void;
};

const useGetAllExpensesPaginated: UseGetAllExpensesPaginated = (filter, pagination) => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_ALL_EXPENSES_PAGINATED, {
    variables: { filter, pagination },
    fetchPolicy: 'cache-and-network',
  });

  return {
    data: data?.findAllExpensesPaginated || null,
    loading,
    error,
    refetch,
  };
};

export default useGetAllExpensesPaginated;
