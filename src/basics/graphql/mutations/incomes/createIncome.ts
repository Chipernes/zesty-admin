import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Income, CreateIncomeInput } from '../../../../generated/zesty.types.ts';

export const createIncomeMutationCall = gql`
  mutation CreateIncome($createIncomeInput: CreateIncomeInput!) {
    createIncome(createIncomeInput: $createIncomeInput) {
      _id
      category
      amount
      description
      date
      source
      referenceNumber
      created
      updated
    }
  }
`;

export type UseCreateIncomeMutationResponse = {
  createIncome: Income;
};

export type UseCreateIncomeMutation = [
  (createIncomeInput: CreateIncomeInput) => Promise<Income | null>,
  MutationResult<UseCreateIncomeMutationResponse>,
];

export const useCreateIncomeMutation = (): UseCreateIncomeMutation => {
  const [createIncomeMutation, state] = useMutation<UseCreateIncomeMutationResponse>(createIncomeMutationCall);

  const executeCreateIncomeMutation = useCallback(async (createIncomeInput: CreateIncomeInput) => {
    try {
      const { data } = await createIncomeMutation({
        variables: { createIncomeInput },
      });
      if (!data?.createIncome) {
        return null;
      }
      return data?.createIncome;
    } catch (error: unknown) {
      return null;
    }
  }, [createIncomeMutation]);

  return [executeCreateIncomeMutation, state];
};
