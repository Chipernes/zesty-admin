import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Order } from '../../../../generated/zesty.types.ts';

export const deleteOrderMutationCall = gql`
  mutation RemoveOrder($id: String!) {
    removeOrder(id: $id) {
      _id
    }
  }
`;

export type UseDeleteOrderMutationResponse = {
  removeOrder: Order;
};

export type UseDeleteOrderMutation = [
  (id: string) => Promise<boolean>,
  MutationResult<UseDeleteOrderMutationResponse>,
];

export const useDeleteOrderMutation = (): UseDeleteOrderMutation => {
  const [deleteOrderMutation, state] = useMutation<UseDeleteOrderMutationResponse>(deleteOrderMutationCall);

  const executeDeleteOrderMutation = useCallback(async (id: string) => {
    try {
      const { data } = await deleteOrderMutation({
        variables: { id },
      });
      return !!data?.removeOrder;
    } catch (error: unknown) {
      return false;
    }
  }, [deleteOrderMutation]);

  return [executeDeleteOrderMutation, state];
};
