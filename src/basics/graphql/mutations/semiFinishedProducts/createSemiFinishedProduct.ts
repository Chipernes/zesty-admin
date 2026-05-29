import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { SemiFinishedProduct, CreateSemiFinishedProductInput } from '../../../../generated/zesty.types.ts';

export const createSemiFinishedProductMutationCall = gql`
  mutation CreateSemiFinishedProduct($input: CreateSemiFinishedProductInput!) {
    createSemiFinishedProduct(input: $input) {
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

export type UseCreateSemiFinishedProductMutationResponse = {
  createSemiFinishedProduct: SemiFinishedProduct;
};

export type UseCreateSemiFinishedProductMutation = [
  (input: CreateSemiFinishedProductInput) => Promise<SemiFinishedProduct | null>,
  MutationResult<UseCreateSemiFinishedProductMutationResponse>,
];

export const useCreateSemiFinishedProductMutation = (): UseCreateSemiFinishedProductMutation => {
  const [createMutation, state] = useMutation<UseCreateSemiFinishedProductMutationResponse>(
    createSemiFinishedProductMutationCall,
  );

  const executeCreateMutation = useCallback(
    async (input: CreateSemiFinishedProductInput) => {
      try {
        const { data } = await createMutation({
          variables: { input },
        });
        if (!data?.createSemiFinishedProduct) {
          return null;
        }
        return data?.createSemiFinishedProduct;
      } catch (error: unknown) {
        return null;
      }
    },
    [createMutation],
  );

  return [executeCreateMutation, state];
};
