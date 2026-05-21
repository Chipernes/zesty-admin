import { ApolloError, gql, useQuery } from '@apollo/client';
import {
  IncomeFilterInput,
  PaginatedIncomeResponse,
  PaginationInput,
} from '../../../../generated/zesty.types.ts';

const GET_ALL_INCOMES_PAGINATED = gql`
  query FindAllIncomesPaginated($filter: IncomeFilterInput, $pagination: PaginationInput) {
    findAllIncomesPaginated(filter: $filter, pagination: $pagination) {
      items {
        _id
        category
        amount
        description
        date
        source
        referenceNumber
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
  findAllIncomesPaginated: PaginatedIncomeResponse;
};

type UseGetAllIncomesPaginated = (
  filter?: IncomeFilterInput,
  pagination?: PaginationInput,
) => {
  loading: boolean;
  error?: ApolloError;
  data: PaginatedIncomeResponse | null;
  refetch: () => void;
};

const useGetAllIncomesPaginated: UseGetAllIncomesPaginated = (filter, pagination) => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_ALL_INCOMES_PAGINATED, {
    variables: { filter, pagination },
    fetchPolicy: 'cache-and-network',
  });

  return {
    data: data?.findAllIncomesPaginated || null,
    loading,
    error,
    refetch,
  };
};

export default useGetAllIncomesPaginated;
