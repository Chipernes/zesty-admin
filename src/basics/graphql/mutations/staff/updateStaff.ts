import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Staff, UpdateStaffInput } from '../../../../generated/zesty.types.ts';

export const updateStaffMutationCall = gql`
  mutation UpdateStaff($id: String!, $updateStaffInput: UpdateStaffInput!) {
    updateStaff(id: $id, updateStaffInput: $updateStaffInput) {
      _id
      firstName
      lastName
      gender
      phoneNumber
      address
      position
      photo
      status
      created
      updated
    }
  }
`;

export type UseUpdateStaffMutationResponse = {
  updateStaff: Staff;
};

export type UseUpdateStaffMutation = [
  (id: string, updateStaffInput: UpdateStaffInput) => Promise<Staff | null>,
  MutationResult<UseUpdateStaffMutationResponse>,
];

export const useUpdateStaffMutation = (): UseUpdateStaffMutation => {
  const [updateStaffMutation, state] = useMutation<UseUpdateStaffMutationResponse>(updateStaffMutationCall);

  const executeUpdateStaffMutation = useCallback(async (id: string, updateStaffInput: UpdateStaffInput) => {
    try {
      const { data } = await updateStaffMutation({
        variables: { id, updateStaffInput },
      });
      if (!data?.updateStaff) {
        return null;
      }
      return data?.updateStaff;
    } catch (error: unknown) {
      return null;
    }
  }, [updateStaffMutation]);

  return [executeUpdateStaffMutation, state];
};
