import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { SalaryPayment, UpdateSalaryPaymentInput } from '../../../../generated/zesty.types.ts';

export const updateSalaryPaymentMutationCall = gql`
  mutation UpdateSalaryPayment($id: String!, $updateSalaryPaymentInput: UpdateSalaryPaymentInput!) {
    updateSalaryPayment(id: $id, updateSalaryPaymentInput: $updateSalaryPaymentInput) {
      _id
      staff {
        _id
        firstName
        lastName
        position
      }
      baseAmount
      bonuses
      deductions
      totalAmount
      periodStart
      periodEnd
      hoursWorked
      shiftsWorked
      status
      notes
      paidAt
      created
      updated
    }
  }
`;

export type UseUpdateSalaryPaymentMutationResponse = {
  updateSalaryPayment: SalaryPayment;
};

export type UseUpdateSalaryPaymentMutation = [
  (id: string, updateSalaryPaymentInput: UpdateSalaryPaymentInput) => Promise<SalaryPayment | null>,
  MutationResult<UseUpdateSalaryPaymentMutationResponse>,
];

export const useUpdateSalaryPaymentMutation = (): UseUpdateSalaryPaymentMutation => {
  const [updateSalaryPaymentMutation, state] = useMutation<UseUpdateSalaryPaymentMutationResponse>(updateSalaryPaymentMutationCall);

  const executeUpdateSalaryPaymentMutation = useCallback(async (id: string, updateSalaryPaymentInput: UpdateSalaryPaymentInput) => {
    try {
      const { data } = await updateSalaryPaymentMutation({
        variables: { id, updateSalaryPaymentInput },
      });
      if (!data?.updateSalaryPayment) {
        return null;
      }
      return data?.updateSalaryPayment;
    } catch (error: unknown) {
      return null;
    }
  }, [updateSalaryPaymentMutation]);

  return [executeUpdateSalaryPaymentMutation, state];
};
