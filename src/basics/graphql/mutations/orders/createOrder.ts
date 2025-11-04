import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Order, CreateOrderInput } from '../../../../generated/zesty.types.ts';

export const createOrderMutationCall = gql`
  mutation CreateOrder($createOrderInput: CreateOrderInput!) {
    createOrder(createOrderInput: $createOrderInput) {
      _id
      staff {
        _id
      }
      table {
        _id
      }
      status
      totalPrice
      paymentMethod
      created
    }
  }
`;

export type UseCreateOrderMutationResponse = {
  createOrder: Order;
};

export type UseCreateOrderMutation = [
  (createOrderInput: CreateOrderInput) => Promise<Order | null>,
  MutationResult<UseCreateOrderMutationResponse>,
];

export const useCreateOrderMutation = (): UseCreateOrderMutation => {
  const [createOrderMutation, state] = useMutation<UseCreateOrderMutationResponse>(createOrderMutationCall);

  const executeCreateOrderMutation = useCallback(async (createOrderInput: CreateOrderInput) => {
    try {
      const { data } = await createOrderMutation({
        variables: { createOrderInput },
      });
      if (!data?.createOrder) {
        return null;
      }
      return data?.createOrder;
    } catch (error: unknown) {
      return null;
    }
  }, [createOrderMutation]);

  return [executeCreateOrderMutation, state];
};
