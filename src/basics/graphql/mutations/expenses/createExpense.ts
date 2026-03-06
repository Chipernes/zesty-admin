import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Expense, CreateExpenseInput } from '../../../../generated/zesty.types.ts';

export const createExpenseMutationCall = gql`
  mutation CreateExpense($createExpenseInput: CreateExpenseInput!) {
    createExpense(createExpenseInput: $createExpenseInput) {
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

export type UseCreateExpenseMutationResponse = {
  createExpense: Expense;
};

export type UseCreateExpenseMutation = [
  (createExpenseInput: CreateExpenseInput) => Promise<Expense | null>,
  MutationResult<UseCreateExpenseMutationResponse>,
];

export const useCreateExpenseMutation = (): UseCreateExpenseMutation => {
  const [createExpenseMutation, state] = useMutation<UseCreateExpenseMutationResponse>(createExpenseMutationCall);

  const executeCreateExpenseMutation = useCallback(async (createExpenseInput: CreateExpenseInput) => {
    try {
      const { data } = await createExpenseMutation({
        variables: { createExpenseInput },
      });
      if (!data?.createExpense) {
        return null;
      }
      return data?.createExpense;
    } catch (error: unknown) {
      return null;
    }
  }, [createExpenseMutation]);

  return [executeCreateExpenseMutation, state];
};
