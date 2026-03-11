import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Expense } from '../../../../generated/zesty.types.ts';

export const removeExpenseMutationCall = gql`
  mutation RemoveExpense($id: String!) {
    removeExpense(id: $id) {
      _id
    }
  }
`;

export type UseRemoveExpenseMutationResponse = {
  removeExpense: Expense;
};

export type UseRemoveExpenseMutation = [
  (id: string) => Promise<Expense | null>,
  MutationResult<UseRemoveExpenseMutationResponse>,
];

export const useRemoveExpenseMutation = (): UseRemoveExpenseMutation => {
  const [removeExpenseMutation, state] = useMutation<UseRemoveExpenseMutationResponse>(removeExpenseMutationCall);

  const executeRemoveExpenseMutation = useCallback(async (id: string) => {
    try {
      const { data } = await removeExpenseMutation({
        variables: { id },
      });
      if (!data?.removeExpense) {
        return null;
      }
      return data?.removeExpense;
    } catch (error: unknown) {
      return null;
    }
  }, [removeExpenseMutation]);

  return [executeRemoveExpenseMutation, state];
};
