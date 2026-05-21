import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Income } from '../../../../generated/zesty.types.ts';

export const removeIncomeMutationCall = gql`
  mutation RemoveIncome($id: String!) {
    removeIncome(id: $id) {
      _id
    }
  }
`;

export type UseRemoveIncomeMutationResponse = {
  removeIncome: Income;
};

export type UseRemoveIncomeMutation = [
  (id: string) => Promise<Income | null>,
  MutationResult<UseRemoveIncomeMutationResponse>,
];

export const useRemoveIncomeMutation = (): UseRemoveIncomeMutation => {
  const [removeIncomeMutation, state] = useMutation<UseRemoveIncomeMutationResponse>(removeIncomeMutationCall);

  const executeRemoveIncomeMutation = useCallback(async (id: string) => {
    try {
      const { data } = await removeIncomeMutation({
        variables: { id },
      });
      if (!data?.removeIncome) {
        return null;
      }
      return data?.removeIncome;
    } catch (error: unknown) {
      return null;
    }
  }, [removeIncomeMutation]);

  return [executeRemoveIncomeMutation, state];
};
