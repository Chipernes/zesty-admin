import { ApolloError, gql, useQuery } from '@apollo/client';
import { SemiFinishedProduct } from '../../../../generated/zesty.types.ts';

const GET_ALL_SEMI_FINISHED_PRODUCTS = gql`
  query SemiFinishedProducts {
    semiFinishedProducts {
      _id
      title
      description
      unit
      stock
      productionDate
      expiryDate
      storageConditions
      recipe {
        ingredient
        quantity
      }
      outputQuantity
      photo
      created
      updated
    }
  }
`;

type ResultType = {
  semiFinishedProducts: SemiFinishedProduct[];
};

type UseGetAllSemiFinishedProducts = () => {
  loading: boolean;
  error?: ApolloError;
  data: SemiFinishedProduct[];
  refetch: () => void;
};

const useGetAllSemiFinishedProducts: UseGetAllSemiFinishedProducts = () => {
  const { data, loading, error, refetch } = useQuery<ResultType>(GET_ALL_SEMI_FINISHED_PRODUCTS, {
    fetchPolicy: 'cache-and-network',
  });

  return {
    data: data?.semiFinishedProducts || [],
    loading,
    error,
    refetch,
  };
};

export default useGetAllSemiFinishedProducts;
