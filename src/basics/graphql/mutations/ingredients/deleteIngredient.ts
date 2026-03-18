import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Ingredient } from '../../../../generated/zesty.types.ts';

export const deleteIngredientMutationCall = gql`
  mutation RemoveIngredient($id: String!) {
    removeIngredient(id: $id) {
      _id
    }
  }
`;

export type UseDeleteIngredientMutationResponse = {
  removeIngredient: Ingredient;
};

export type UseDeleteIngredientMutation = [
  (id: string) => Promise<boolean>,
  MutationResult<UseDeleteIngredientMutationResponse>,
];

export const useDeleteIngredientMutation = (): UseDeleteIngredientMutation => {
  const [deleteIngredientMutation, state] = useMutation<UseDeleteIngredientMutationResponse>(
    deleteIngredientMutationCall,
  );

  const executeDeleteIngredientMutation = useCallback(
    async (id: string) => {
      try {
        const { data } = await deleteIngredientMutation({
          variables: { id },
        });
        return !!data?.removeIngredient;
      } catch (error: unknown) {
        return false;
      }
    },
    [deleteIngredientMutation],
  );

  return [executeDeleteIngredientMutation, state];
};
