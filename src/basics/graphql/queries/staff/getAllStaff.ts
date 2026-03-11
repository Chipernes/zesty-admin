import { ApolloError, gql, useQuery } from '@apollo/client';
import { Staff } from '../../../../generated/zesty.types.ts';

const GET_ALL_STAFF = gql`
  query FindAllStaff {
    findAllStaff {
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
  }
`;

type ResultType = {
  findAllStaff: Staff[];
};

type UseGetAllStaff = () => {
  loading: boolean;
  error?: ApolloError;
  data: Staff[];
};

const useGetAllStaff: UseGetAllStaff = () => {
  const { data, loading, error } = useQuery<ResultType>(GET_ALL_STAFF, {
    fetchPolicy: 'cache-and-network',
  });

  return {
    data: data?.findAllStaff || [],
    loading,
    error,
  };
};

export default useGetAllStaff;
