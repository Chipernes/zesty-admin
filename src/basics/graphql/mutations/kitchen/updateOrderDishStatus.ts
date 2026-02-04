import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { OrderDish, OrderDishStatus } from '../../../../generated/zesty.types.ts';

const UPDATE_ORDER_DISH_STATUS = gql`
  mutation UpdateOrderDishStatus($id: String!, $status: OrderDishStatus!) {
    updateOrderDishStatus(id: $id, status: $status) {
      _id
      status
      updated
    }
  }
`;

type ResponseType = {
  updateOrderDishStatus: OrderDish;
};

type UseUpdateOrderDishStatusMutation = [
  (id: string, status: OrderDishStatus) => Promise<OrderDish | null>,
  MutationResult<ResponseType>,
];

export const useUpdateOrderDishStatusMutation = (): UseUpdateOrderDishStatusMutation => {
  const [mutation, state] = useMutation<ResponseType>(UPDATE_ORDER_DISH_STATUS);

  const execute = useCallback(async (id: string, status: OrderDishStatus) => {
    try {
      const { data } = await mutation({
        variables: { id, status },
      });
      return data?.updateOrderDishStatus || null;
    } catch {
      return null;
    }
  }, [mutation]);

  return [execute, state];
};
