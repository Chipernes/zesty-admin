import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { SemiFinishedProduct } from '../../../../generated/zesty.types.ts';

export const deleteSemiFinishedProductMutationCall = gql`
  mutation RemoveSemiFinishedProduct($id: String!) {
    removeSemiFinishedProduct(id: $id) {
      _id
      title
    }
  }
`;

export type UseDeleteSemiFinishedProductMutationResponse = {
  removeSemiFinishedProduct: SemiFinishedProduct;
};

export type UseDeleteSemiFinishedProductMutation = [
  (id: string) => Promise<SemiFinishedProduct | null>,
  MutationResult<UseDeleteSemiFinishedProductMutationResponse>,
];

export const useDeleteSemiFinishedProductMutation = (): UseDeleteSemiFinishedProductMutation => {
  const [deleteMutation, state] = useMutation<UseDeleteSemiFinishedProductMutationResponse>(
    deleteSemiFinishedProductMutationCall,
  );

  const executeDeleteMutation = useCallback(
    async (id: string) => {
      try {
        const { data } = await deleteMutation({
          variables: { id },
        });
        if (!data?.removeSemiFinishedProduct) {
          return null;
        }
        return data?.removeSemiFinishedProduct;
      } catch (error: unknown) {
        return null;
      }
    },
    [deleteMutation],
  );

  return [executeDeleteMutation, state];
};
