import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Staff } from '../../../../generated/zesty.types.ts';

export const removeStaffMutationCall = gql`
  mutation RemoveStaff($id: String!) {
    removeStaff(id: $id) {
      _id
    }
  }
`;

export type UseRemoveStaffMutationResponse = {
  removeStaff: Staff;
};

export type UseRemoveStaffMutation = [
  (id: string) => Promise<Staff | null>,
  MutationResult<UseRemoveStaffMutationResponse>,
];

export const useRemoveStaffMutation = (): UseRemoveStaffMutation => {
  const [removeStaffMutation, state] = useMutation<UseRemoveStaffMutationResponse>(removeStaffMutationCall);

  const executeRemoveStaffMutation = useCallback(async (id: string) => {
    try {
      const { data } = await removeStaffMutation({
        variables: { id },
      });
      if (!data?.removeStaff) {
        return null;
      }
      return data?.removeStaff;
    } catch (error: unknown) {
      return null;
    }
  }, [removeStaffMutation]);

  return [executeRemoveStaffMutation, state];
};
