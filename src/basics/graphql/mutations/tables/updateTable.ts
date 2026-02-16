import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Table, UpdateTableInput } from '../../../../generated/zesty.types.ts';

export const updateTableMutationCall = gql`
  mutation UpdateTable($id: String!, $updateTableInput: UpdateTableInput!) {
    updateTable(id: $id, updateTableInput: $updateTableInput) {
      _id
      number
      name
      section
      capacity
      status
      created
      updated
    }
  }
`;

export type UseUpdateTableMutationResponse = {
  updateTable: Table;
};

export type UseUpdateTableMutation = [
  (id: string, updateTableInput: UpdateTableInput) => Promise<Table | null>,
  MutationResult<UseUpdateTableMutationResponse>,
];

export const useUpdateTableMutation = (): UseUpdateTableMutation => {
  const [updateTableMutation, state] = useMutation<UseUpdateTableMutationResponse>(updateTableMutationCall);

  const executeUpdateTableMutation = useCallback(async (id: string, updateTableInput: UpdateTableInput) => {
    try {
      const { data } = await updateTableMutation({
        variables: { id, updateTableInput },
      });
      if (!data?.updateTable) {
        return null;
      }
      return data?.updateTable;
    } catch (error: unknown) {
      return null;
    }
  }, [updateTableMutation]);

  return [executeUpdateTableMutation, state];
};
