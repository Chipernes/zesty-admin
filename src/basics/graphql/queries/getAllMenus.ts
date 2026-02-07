import { ApolloError, gql, useQuery } from '@apollo/client';
import { Menu } from '../../../generated/zesty.types.ts';

const GET_ALL_MENUS = gql`
  query FindAllMenus {
    findAllMenus {
      _id
      title
      type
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

  return {
    data: data?.findAllMenus || [],
    loading,
    error,
  };
};

export default useGetAllMenus;
