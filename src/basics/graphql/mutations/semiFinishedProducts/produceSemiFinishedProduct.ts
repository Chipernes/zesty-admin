import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { SemiFinishedProduct, ProduceSemiFinishedProductInput } from '../../../../generated/zesty.types.ts';

export const produceSemiFinishedProductMutationCall = gql`
  mutation ProduceSemiFinishedProduct($input: ProduceSemiFinishedProductInput!) {
    produceSemiFinishedProduct(input: $input) {
      _id
      title
      stock
      productionDate
      expiryDate
      shelfLifeHours
      updated
    }
  }
`;

export type UseProduceSemiFinishedProductMutationResponse = {
  produceSemiFinishedProduct: SemiFinishedProduct;
};

export type UseProduceSemiFinishedProductMutation = [
  (input: ProduceSemiFinishedProductInput) => Promise<SemiFinishedProduct | null>,
  MutationResult<UseProduceSemiFinishedProductMutationResponse>,
];

export const useProduceSemiFinishedProductMutation = (): UseProduceSemiFinishedProductMutation => {
  const [produceMutation, state] = useMutation<UseProduceSemiFinishedProductMutationResponse>(
    produceSemiFinishedProductMutationCall,
  );

  const executeProduceMutation = useCallback(
    async (input: ProduceSemiFinishedProductInput) => {
      const { data } = await produceMutation({
        variables: { input },
      });
      if (!data?.produceSemiFinishedProduct) {
        return null;
      }
      return data?.produceSemiFinishedProduct;
    },
    [produceMutation],
  );

  return [executeProduceMutation, state];
};
