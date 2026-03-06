import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Expense, UpdateExpenseInput } from '../../../../generated/zesty.types.ts';

export const updateExpenseMutationCall = gql`
  mutation UpdateExpense($id: String!, $updateExpenseInput: UpdateExpenseInput!) {
    updateExpense(id: $id, updateExpenseInput: $updateExpenseInput) {
      _id
      category
      amount
      description
      date
      supplier
      invoiceNumber
      created
      updated
    }
  }
`;

export type UseUpdateExpenseMutationResponse = {
  updateExpense: Expense;
};

export type UseUpdateExpenseMutation = [
  (id: string, updateExpenseInput: UpdateExpenseInput) => Promise<Expense | null>,
  MutationResult<UseUpdateExpenseMutationResponse>,
];

export const useUpdateExpenseMutation = (): UseUpdateExpenseMutation => {
  const [updateExpenseMutation, state] = useMutation<UseUpdateExpenseMutationResponse>(updateExpenseMutationCall);

  const executeUpdateExpenseMutation = useCallback(async (id: string, updateExpenseInput: UpdateExpenseInput) => {
    try {
      const { data } = await updateExpenseMutation({
        variables: { id, updateExpenseInput },
      });
      if (!data?.updateExpense) {
        return null;
      }
      return data?.updateExpense;
    } catch (error: unknown) {
      return null;
    }
  }, [updateExpenseMutation]);

  return [executeUpdateExpenseMutation, state];
};
