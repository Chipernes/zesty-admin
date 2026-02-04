import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { OrderDish, UpdateOrderDishInput } from '../../../../generated/zesty.types.ts';

export const updateOrderDishMutationCall = gql`
  mutation UpdateOrderDish($id: String!, $updateOrderDishInput: UpdateOrderDishInput!) {
    updateOrderDish(id: $id, updateOrderDishInput: $updateOrderDishInput) {
      _id
      status
      quantity
      price
    }
  }
`;

export type UseUpdateOrderDishMutationResponse = {
  updateOrderDish: OrderDish;
};

export type UseUpdateOrderDishMutation = [
  (id: string, updateOrderDishInput: UpdateOrderDishInput) => Promise<OrderDish | null>,
  MutationResult<UseUpdateOrderDishMutationResponse>,
];

export const useUpdateOrderDishMutation = (): UseUpdateOrderDishMutation => {
  const [updateOrderDishMutation, state] = useMutation<UseUpdateOrderDishMutationResponse>(updateOrderDishMutationCall);

  const executeUpdateOrderDishMutation = useCallback(async (id: string, updateOrderDishInput: UpdateOrderDishInput) => {
    try {
      const { data } = await updateOrderDishMutation({
        variables: { id, updateOrderDishInput },
      });
      if (!data?.updateOrderDish) {
        return null;
      }
      return data?.updateOrderDish;
    } catch (error: unknown) {
      return null;
    }
  }, [updateOrderDishMutation]);

  return [executeUpdateOrderDishMutation, state];
};
