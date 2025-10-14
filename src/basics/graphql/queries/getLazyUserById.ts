import { ApolloError, gql, useLazyQuery } from '@apollo/client';
import { User } from '../../../generated/zesty.types.ts';

const GET_LAZY_USER_BY_ID = gql`
  query FindOneUser($id: String!) {
    findOneUser(id: $id) {
      email
      login
      role
    }
  }
`;

type ResultType = {
  findOneUser: User[];
};

type UseLazyGetUserById = () => {
  queryGetUserById: Function;
  loading: boolean;
  error?: ApolloError;
  data: User[];
};

const useLazyGetUserById: UseLazyGetUserById = () => {
  const [queryGetUserById, { data, loading, error }] = useLazyQuery<ResultType>(GET_LAZY_USER_BY_ID, {
    fetchPolicy: 'cache-and-network',
  });

  return {
    queryGetUserById,
    data: data?.findOneUser || [],
    loading,
    error,
  };
};

export default useLazyGetUserById;
