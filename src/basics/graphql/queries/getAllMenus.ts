import { ApolloError, gql, useQuery } from '@apollo/client';
import { useMemo } from 'react';
import { Menu } from '../../../generated/zesty.types.ts';

const GET_ALL_MENUS = gql`
  query FindAllMenus {
    findAllMenus {
      _id
      title
      type
      created
      updated
    }
  }
`;

type ResultType = {
  findAllMenus: Menu[];
};

type UseGetAllMenus = () => {
  loading: boolean;
  error?: ApolloError;
  data: Menu[];
};

const useGetAllMenus: UseGetAllMenus = () => {
  const { data, loading, error } = useQuery<ResultType>(GET_ALL_MENUS, {
    fetchPolicy: 'cache-and-network',
  });

  const memoizedData = useMemo(
    () => data?.findAllMenus || [],
    [data?.findAllMenus],
  );

  return {
    data: memoizedData,
    loading,
    error,
  };
};

export default useGetAllMenus;
