import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Ingredient, UpdateIngredientInput } from '../../../../generated/zesty.types.ts';

export const updateIngredientMutationCall = gql`
  mutation UpdateIngredient($id: String!, $updateIngredientInput: UpdateIngredientInput!) {
    updateIngredient(id: $id, updateIngredientInput: $updateIngredientInput) {
      _id
      title
      unit
      stock
      minStockLevel
      costPerUnit
      isAllergic
      photo
      created
      updated
    }
  }
`;

export type UseUpdateIngredientMutationResponse = {
  updateIngredient: Ingredient;
};

export type UseUpdateIngredientMutation = [
  (id: string, updateIngredientInput: UpdateIngredientInput) => Promise<Ingredient | null>,
  MutationResult<UseUpdateIngredientMutationResponse>,
];

export const useUpdateIngredientMutation = (): UseUpdateIngredientMutation => {
  const [updateIngredientMutation, state] = useMutation<UseUpdateIngredientMutationResponse>(
    updateIngredientMutationCall,
  );

  const executeUpdateIngredientMutation = useCallback(
    async (id: string, updateIngredientInput: UpdateIngredientInput) => {
      try {
        const { data } = await updateIngredientMutation({
          variables: { id, updateIngredientInput },
        });
        if (!data?.updateIngredient) {
          return null;
        }
        return data?.updateIngredient;
      } catch (error: unknown) {
        return null;
      }
    },
    [updateIngredientMutation],
  );

  return [executeUpdateIngredientMutation, state];
};
