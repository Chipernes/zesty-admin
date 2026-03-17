import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Ingredient, CreateIngredientInput } from '../../../../generated/zesty.types.ts';

export const createIngredientMutationCall = gql`
  mutation CreateIngredient($createIngredientInput: CreateIngredientInput!) {
    createIngredient(createIngredientInput: $createIngredientInput) {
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

export type UseCreateIngredientMutationResponse = {
  createIngredient: Ingredient;
};

export type UseCreateIngredientMutation = [
  (createIngredientInput: CreateIngredientInput) => Promise<Ingredient | null>,
  MutationResult<UseCreateIngredientMutationResponse>,
];

export const useCreateIngredientMutation = (): UseCreateIngredientMutation => {
  const [createIngredientMutation, state] = useMutation<UseCreateIngredientMutationResponse>(
    createIngredientMutationCall,
  );

  const executeCreateIngredientMutation = useCallback(
    async (createIngredientInput: CreateIngredientInput) => {
      try {
        const { data } = await createIngredientMutation({
          variables: { createIngredientInput },
        });
        if (!data?.createIngredient) {
          return null;
        }
        return data?.createIngredient;
      } catch (error: unknown) {
        return null;
      }
    },
    [createIngredientMutation],
  );

  return [executeCreateIngredientMutation, state];
};
