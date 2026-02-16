import { ApolloError, gql, useQuery } from '@apollo/client';
import { Table } from '../../../../generated/zesty.types.ts';

const GET_ALL_TABLES = gql`
  query FindAllTables {
    findAllTables {
      _id
      number
      name
      section
      capacity
      status
      assignedWaiterId
    }
  }
`;

type ResultType = {
  findAllTables: Table[];
};

type UseGetAllTables = () => {
  loading: boolean;
  error?: ApolloError;
  data: Table[];
};

const useGetAllTables: UseGetAllTables = () => {
  const { data, loading, error } = useQuery<ResultType>(GET_ALL_TABLES, {
    fetchPolicy: 'cache-and-network',
  });

  return {
    data: data?.findAllTables || [],
    loading,
    error,
  };
};

export default useGetAllTables;
