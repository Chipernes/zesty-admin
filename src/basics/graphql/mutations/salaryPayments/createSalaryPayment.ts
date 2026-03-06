import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { SalaryPayment, CreateSalaryPaymentInput } from '../../../../generated/zesty.types.ts';

export const createSalaryPaymentMutationCall = gql`
  mutation CreateSalaryPayment($createSalaryPaymentInput: CreateSalaryPaymentInput!) {
    createSalaryPayment(createSalaryPaymentInput: $createSalaryPaymentInput) {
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

export type UseCreateSalaryPaymentMutationResponse = {
  createSalaryPayment: SalaryPayment;
};

export type UseCreateSalaryPaymentMutation = [
  (createSalaryPaymentInput: CreateSalaryPaymentInput) => Promise<SalaryPayment | null>,
  MutationResult<UseCreateSalaryPaymentMutationResponse>,
];

export const useCreateSalaryPaymentMutation = (): UseCreateSalaryPaymentMutation => {
  const [createSalaryPaymentMutation, state] = useMutation<UseCreateSalaryPaymentMutationResponse>(createSalaryPaymentMutationCall);

  const executeCreateSalaryPaymentMutation = useCallback(async (createSalaryPaymentInput: CreateSalaryPaymentInput) => {
    try {
      const { data } = await createSalaryPaymentMutation({
        variables: { createSalaryPaymentInput },
      });
      if (!data?.createSalaryPayment) {
        return null;
      }
      return data?.createSalaryPayment;
    } catch (error: unknown) {
      return null;
    }
  }, [createSalaryPaymentMutation]);

  return [executeCreateSalaryPaymentMutation, state];
};
