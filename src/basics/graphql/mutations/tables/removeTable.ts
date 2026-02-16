import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Table } from '../../../../generated/zesty.types.ts';

export const removeTableMutationCall = gql`
  mutation RemoveTable($id: String!) {
    removeTable(id: $id) {
      _id
    }
  }
`;

export type UseRemoveTableMutationResponse = {
  removeTable: Table;
};

export type UseRemoveTableMutation = [
  (id: string) => Promise<Table | null>,
  MutationResult<UseRemoveTableMutationResponse>,
];

export const useRemoveTableMutation = (): UseRemoveTableMutation => {
  const [removeTableMutation, state] = useMutation<UseRemoveTableMutationResponse>(removeTableMutationCall);

  const executeRemoveTableMutation = useCallback(async (id: string) => {
    try {
      const { data } = await removeTableMutation({
        variables: { id },
      });
      if (!data?.removeTable) {
        return null;
      }
      return data?.removeTable;
    } catch (error: unknown) {
      return null;
    }
  }, [removeTableMutation]);

  return [executeRemoveTableMutation, state];
};
