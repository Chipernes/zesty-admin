import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { OrderDish } from '../../../../generated/zesty.types.ts';

const ASSIGN_ORDER_DISH_COOK = gql`
  mutation AssignOrderDishCook($id: String!, $updateOrderDishInput: UpdateOrderDishInput!) {
    updateOrderDish(id: $id, updateOrderDishInput: $updateOrderDishInput) {
      _id
      staff {
        _id
        firstName
        lastName
      }
      status
      updated
    }
  }
`;

type ResponseType = {
  updateOrderDish: OrderDish;
};

type UseAssignOrderDishCookMutation = [
  (id: string, staffId: string) => Promise<OrderDish | null>,
  MutationResult<ResponseType>,
];

export const useAssignOrderDishCookMutation = (): UseAssignOrderDishCookMutation => {
  const [mutation, state] = useMutation<ResponseType>(ASSIGN_ORDER_DISH_COOK);

  const execute = useCallback(async (id: string, staffId: string) => {
    try {
      const { data } = await mutation({
        variables: { id, updateOrderDishInput: { staff: staffId } },
      });
      return data?.updateOrderDish || null;
    } catch {
      return null;
    }
  }, [mutation]);

  return [execute, state];
};
