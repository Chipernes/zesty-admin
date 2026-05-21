import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Income, UpdateIncomeInput } from '../../../../generated/zesty.types.ts';

export const updateIncomeMutationCall = gql`
  mutation UpdateIncome($id: String!, $updateIncomeInput: UpdateIncomeInput!) {
    updateIncome(id: $id, updateIncomeInput: $updateIncomeInput) {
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

export type UseUpdateIncomeMutationResponse = {
  updateIncome: Income;
};

export type UseUpdateIncomeMutation = [
  (id: string, updateIncomeInput: UpdateIncomeInput) => Promise<Income | null>,
  MutationResult<UseUpdateIncomeMutationResponse>,
];

export const useUpdateIncomeMutation = (): UseUpdateIncomeMutation => {
  const [updateIncomeMutation, state] = useMutation<UseUpdateIncomeMutationResponse>(updateIncomeMutationCall);

  const executeUpdateIncomeMutation = useCallback(async (id: string, updateIncomeInput: UpdateIncomeInput) => {
    try {
      const { data } = await updateIncomeMutation({
        variables: { id, updateIncomeInput },
      });
      if (!data?.updateIncome) {
        return null;
      }
      return data?.updateIncome;
    } catch (error: unknown) {
      return null;
    }
  }, [updateIncomeMutation]);

  return [executeUpdateIncomeMutation, state];
};
