import { ApolloError, gql, useQuery } from '@apollo/client';
import { SalaryPayment, SalaryPaymentFilterInput } from '../../../../generated/zesty.types.ts';

const GET_ALL_SALARY_PAYMENTS = gql`
  query FindAllSalaryPayments($filter: SalaryPaymentFilterInput) {
    findAllSalaryPayments(filter: $filter) {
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
  }
`;

type ResultType = {
  findAllSalaryPayments: SalaryPayment[];
};

type UseGetAllSalaryPayments = (filter?: SalaryPaymentFilterInput) => {
  loading: boolean;
  error?: ApolloError;
  data: SalaryPayment[];
  refetch: () => void;
};

const useGetAllSalaryPayments: UseGetAllSalaryPayments = (filter) => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_ALL_SALARY_PAYMENTS, {
    variables: { filter },
    fetchPolicy: 'cache-and-network',
  });

  return {
    data: data?.findAllSalaryPayments || [],
    loading,
    error,
    refetch,
  };
};

export default useGetAllSalaryPayments;
