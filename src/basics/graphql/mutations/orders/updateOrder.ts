import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Order, UpdateOrderInput } from '../../../../generated/zesty.types.ts';

export const updateOrderMutationCall = gql`
  mutation UpdateOrder($id: String!, $updateOrderInput: UpdateOrderInput!) {
    updateOrder(id: $id, updateOrderInput: $updateOrderInput) {
      _id
      staff {
        _id
        firstName
        lastName
      }
      table {
        _id
        number
        name
      }
      status
      totalPrice
      paymentMethod
      updated
    }
  }
`;

export type UseUpdateOrderMutationResponse = {
  updateOrder: Order;
};

export type UseUpdateOrderMutation = [
  (id: string, updateOrderInput: UpdateOrderInput) => Promise<Order | null>,
  MutationResult<UseUpdateOrderMutationResponse>,
];

export const useUpdateOrderMutation = (): UseUpdateOrderMutation => {
  const [updateOrderMutation, state] = useMutation<UseUpdateOrderMutationResponse>(updateOrderMutationCall);

  const executeUpdateOrderMutation = useCallback(async (id: string, updateOrderInput: UpdateOrderInput) => {
    try {
      const { data } = await updateOrderMutation({
        variables: { id, updateOrderInput },
      });
      if (!data?.updateOrder) {
        return null;
      }
      return data?.updateOrder;
    } catch (error: unknown) {
      return null;
    }
  }, [updateOrderMutation]);

  return [executeUpdateOrderMutation, state];
};
