import { ApolloError, gql, useQuery } from '@apollo/client';
import { Expense, ExpenseFilterInput } from '../../../../generated/zesty.types.ts';

const GET_ALL_EXPENSES = gql`
  query FindAllExpenses($filter: ExpenseFilterInput) {
    findAllExpenses(filter: $filter) {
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
  }
`;

type ResultType = {
  findAllExpenses: Expense[];
};

type UseGetAllExpenses = (filter?: ExpenseFilterInput) => {
  loading: boolean;
  error?: ApolloError;
  data: Expense[];
  refetch: () => void;
};

const useGetAllExpenses: UseGetAllExpenses = (filter) => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_ALL_EXPENSES, {
    variables: { filter },
    fetchPolicy: 'cache-and-network',
  });

  return {
    data: data?.findAllExpenses || [],
    loading,
    error,
    refetch,
  };
};

export default useGetAllExpenses;
