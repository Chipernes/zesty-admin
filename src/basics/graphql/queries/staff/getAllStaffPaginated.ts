import { ApolloError, gql, useQuery } from '@apollo/client';
import { PaginatedStaffResponse, PaginationInput } from '../../../../generated/zesty.types.ts';

const GET_ALL_STAFF_PAGINATED = gql`
  query FindAllStaffPaginated($pagination: PaginationInput) {
    findAllStaffPaginated(pagination: $pagination) {
      items {
        _id
        firstName
        lastName
        gender
        phoneNumber
        address
        position
        photo
        status
        baseSalary
        salaryType
        bankAccount
        bankName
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
  findAllStaffPaginated: PaginatedStaffResponse;
};

type UseGetAllStaffPaginated = (pagination?: PaginationInput) => {
  loading: boolean;
  error?: ApolloError;
  data: PaginatedStaffResponse | null;
  refetch: () => void;
};

const useGetAllStaffPaginated: UseGetAllStaffPaginated = (pagination) => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_ALL_STAFF_PAGINATED, {
    variables: { pagination },
    fetchPolicy: 'cache-and-network',
  });

  return {
    data: data?.findAllStaffPaginated || null,
    loading,
    error,
    refetch,
  };
};

export default useGetAllStaffPaginated;
