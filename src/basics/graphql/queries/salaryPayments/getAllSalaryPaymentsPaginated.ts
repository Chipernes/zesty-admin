import { ApolloError, gql, useQuery } from '@apollo/client';
import {
  SalaryPaymentFilterInput,
  PaginatedSalaryPaymentResponse,
  PaginationInput,
} from '../../../../generated/zesty.types.ts';

const GET_ALL_SALARY_PAYMENTS_PAGINATED = gql`
  query FindAllSalaryPaymentsPaginated($filter: SalaryPaymentFilterInput, $pagination: PaginationInput) {
    findAllSalaryPaymentsPaginated(filter: $filter, pagination: $pagination) {
      items {
        _id
        staff {
          _id
          firstName
          lastName
          position
        }
        baseAmount
        bonuses
        deductions
        totalAmount
        periodStart
        periodEnd
        hoursWorked
        shiftsWorked
        status
        notes
        paidAt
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
  findAllSalaryPaymentsPaginated: PaginatedSalaryPaymentResponse;
};

type UseGetAllSalaryPaymentsPaginated = (
  filter?: SalaryPaymentFilterInput,
  pagination?: PaginationInput,
) => {
  loading: boolean;
  error?: ApolloError;
  data: PaginatedSalaryPaymentResponse | null;
  refetch: () => void;
};

const useGetAllSalaryPaymentsPaginated: UseGetAllSalaryPaymentsPaginated = (filter, pagination) => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_ALL_SALARY_PAYMENTS_PAGINATED, {
    variables: { filter, pagination },
    fetchPolicy: 'cache-and-network',
  });

  return {
    data: data?.findAllSalaryPaymentsPaginated || null,
    loading,
    error,
    refetch,
  };
};

export default useGetAllSalaryPaymentsPaginated;
