import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Ingredient } from '../../../../generated/zesty.types.ts';

export const updateIngredientStockMutationCall = gql`
  mutation UpdateIngredientStock($id: String!, $quantity: Float!) {
    updateIngredientStock(id: $id, quantity: $quantity) {
      _id
      title
      stock
      minStockLevel
    }
  }
`;

export type UseUpdateIngredientStockMutationResponse = {
  updateIngredientStock: Ingredient;
};

export type UseUpdateIngredientStockMutation = [
  (id: string, quantity: number) => Promise<Ingredient | null>,
  MutationResult<UseUpdateIngredientStockMutationResponse>,
];

export const useUpdateIngredientStockMutation = (): UseUpdateIngredientStockMutation => {
  const [updateStockMutation, state] = useMutation<UseUpdateIngredientStockMutationResponse>(
    updateIngredientStockMutationCall,
  );

  const executeUpdateStockMutation = useCallback(
    async (id: string, quantity: number) => {
      try {
        const { data } = await updateStockMutation({
          variables: { id, quantity },
        });
        if (!data?.updateIngredientStock) {
          return null;
        }
        return data?.updateIngredientStock;
      } catch (error: unknown) {
        return null;
      }
    },
    [updateStockMutation],
  );

  return [executeUpdateStockMutation, state];
};
