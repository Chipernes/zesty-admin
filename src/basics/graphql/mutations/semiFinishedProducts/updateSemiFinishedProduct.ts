import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { SemiFinishedProduct, UpdateSemiFinishedProductInput } from '../../../../generated/zesty.types.ts';

export const updateSemiFinishedProductMutationCall = gql`
  mutation UpdateSemiFinishedProduct($id: String!, $input: UpdateSemiFinishedProductInput!) {
    updateSemiFinishedProduct(id: $id, input: $input) {
      _id
      title
      description
      unit
      stock
      productionDate
      expiryDate
      shelfLifeHours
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

export type UseUpdateSemiFinishedProductMutationResponse = {
  updateSemiFinishedProduct: SemiFinishedProduct;
};

export type UseUpdateSemiFinishedProductMutation = [
  (id: string, input: UpdateSemiFinishedProductInput) => Promise<SemiFinishedProduct | null>,
  MutationResult<UseUpdateSemiFinishedProductMutationResponse>,
];

export const useUpdateSemiFinishedProductMutation = (): UseUpdateSemiFinishedProductMutation => {
  const [updateMutation, state] = useMutation<UseUpdateSemiFinishedProductMutationResponse>(
    updateSemiFinishedProductMutationCall,
  );

  const executeUpdateMutation = useCallback(
    async (id: string, input: UpdateSemiFinishedProductInput) => {
      try {
        const { data } = await updateMutation({
          variables: { id, input },
        });
        if (!data?.updateSemiFinishedProduct) {
          return null;
        }
        return data?.updateSemiFinishedProduct;
      } catch (error: unknown) {
        return null;
      }
    },
    [updateMutation],
  );

  return [executeUpdateMutation, state];
};
