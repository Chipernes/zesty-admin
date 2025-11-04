import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { OrderDish, CreateOrderDishInput } from '../../../../generated/zesty.types.ts';

export const createOrderDishMutationCall = gql`
  mutation CreateOrderDish($createOrderDishInput: CreateOrderDishInput!) {
    createOrderDish(createOrderDishInput: $createOrderDishInput) {
      _id
      order {
        _id
      }
      dish {
        _id
      }
      quantity
      price
      status
    }
  }
`;

export type UseCreateOrderDishMutationResponse = {
  createOrderDish: OrderDish;
};

export type UseCreateOrderDishMutation = [
  (createOrderDishInput: CreateOrderDishInput) => Promise<OrderDish | null>,
  MutationResult<UseCreateOrderDishMutationResponse>,
];

export const useCreateOrderDishMutation = (): UseCreateOrderDishMutation => {
  const [createOrderDishMutation, state] = useMutation<UseCreateOrderDishMutationResponse>(createOrderDishMutationCall);

  const executeCreateOrderDishMutation = useCallback(async (createOrderDishInput: CreateOrderDishInput) => {
    try {
      const { data } = await createOrderDishMutation({
        variables: { createOrderDishInput },
      });
      if (!data?.createOrderDish) {
        return null;
      }
      return data?.createOrderDish;
    } catch (error: unknown) {
      return null;
    }
  }, [createOrderDishMutation]);

  return [executeCreateOrderDishMutation, state];
};
