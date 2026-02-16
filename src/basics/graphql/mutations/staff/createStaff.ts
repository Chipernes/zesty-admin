import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Staff, CreateStaffInput } from '../../../../generated/zesty.types.ts';

export const createStaffMutationCall = gql`
  mutation CreateStaff($createStaffInput: CreateStaffInput!) {
    createStaff(createStaffInput: $createStaffInput) {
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

export type UseCreateStaffMutationResponse = {
  createStaff: Staff;
};

export type UseCreateStaffMutation = [
  (createStaffInput: CreateStaffInput) => Promise<Staff | null>,
  MutationResult<UseCreateStaffMutationResponse>,
];

export const useCreateStaffMutation = (): UseCreateStaffMutation => {
  const [createStaffMutation, state] = useMutation<UseCreateStaffMutationResponse>(createStaffMutationCall);

  const executeCreateStaffMutation = useCallback(async (createStaffInput: CreateStaffInput) => {
    try {
      const { data } = await createStaffMutation({
        variables: { createStaffInput },
      });
      if (!data?.createStaff) {
        return null;
      }
      return data?.createStaff;
    } catch (error: unknown) {
      return null;
    }
  }, [createStaffMutation]);

  return [executeCreateStaffMutation, state];
};
