import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { SalaryPayment } from '../../../../generated/zesty.types.ts';

export const removeSalaryPaymentMutationCall = gql`
  mutation RemoveSalaryPayment($id: String!) {
    removeSalaryPayment(id: $id) {
      _id
    }
  }
`;

export type UseRemoveSalaryPaymentMutationResponse = {
  removeSalaryPayment: SalaryPayment;
};

export type UseRemoveSalaryPaymentMutation = [
  (id: string) => Promise<SalaryPayment | null>,
  MutationResult<UseRemoveSalaryPaymentMutationResponse>,
];

export const useRemoveSalaryPaymentMutation = (): UseRemoveSalaryPaymentMutation => {
  const [removeSalaryPaymentMutation, state] = useMutation<UseRemoveSalaryPaymentMutationResponse>(removeSalaryPaymentMutationCall);

  const executeRemoveSalaryPaymentMutation = useCallback(async (id: string) => {
    try {
      const { data } = await removeSalaryPaymentMutation({
        variables: { id },
      });
      if (!data?.removeSalaryPayment) {
        return null;
      }
      return data?.removeSalaryPayment;
    } catch (error: unknown) {
      return null;
    }
  }, [removeSalaryPaymentMutation]);

  return [executeRemoveSalaryPaymentMutation, state];
};
