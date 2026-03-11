import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { SalaryPayment } from '../../../../generated/zesty.types.ts';

export const markSalaryPaymentAsPaidMutationCall = gql`
  mutation MarkSalaryPaymentAsPaid($id: String!) {
    markSalaryPaymentAsPaid(id: $id) {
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
      status
      paidAt
      updated
    }
  }
`;

export type UseMarkSalaryPaymentAsPaidMutationResponse = {
  markSalaryPaymentAsPaid: SalaryPayment;
};

export type UseMarkSalaryPaymentAsPaidMutation = [
  (id: string) => Promise<SalaryPayment | null>,
  MutationResult<UseMarkSalaryPaymentAsPaidMutationResponse>,
];

export const useMarkSalaryPaymentAsPaidMutation = (): UseMarkSalaryPaymentAsPaidMutation => {
  const [markSalaryPaymentAsPaidMutation, state] = useMutation<UseMarkSalaryPaymentAsPaidMutationResponse>(
    markSalaryPaymentAsPaidMutationCall,
  );

  const executeMarkSalaryPaymentAsPaidMutation = useCallback(async (id: string) => {
    try {
      const { data } = await markSalaryPaymentAsPaidMutation({
        variables: { id },
      });
      if (!data?.markSalaryPaymentAsPaid) {
        return null;
      }
      return data?.markSalaryPaymentAsPaid;
    } catch (error: unknown) {
      return null;
    }
  }, [markSalaryPaymentAsPaidMutation]);

  return [executeMarkSalaryPaymentAsPaidMutation, state];
};
