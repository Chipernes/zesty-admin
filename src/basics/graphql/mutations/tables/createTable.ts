import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Table, CreateTableInput } from '../../../../generated/zesty.types.ts';

export const createTableMutationCall = gql`
  mutation CreateTable($createTableInput: CreateTableInput!) {
    createTable(createTableInput: $createTableInput) {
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

export type UseCreateTableMutationResponse = {
  createTable: Table;
};

export type UseCreateTableMutation = [
  (createTableInput: CreateTableInput) => Promise<Table | null>,
  MutationResult<UseCreateTableMutationResponse>,
];

export const useCreateTableMutation = (): UseCreateTableMutation => {
  const [createTableMutation, state] = useMutation<UseCreateTableMutationResponse>(createTableMutationCall);

  const executeCreateTableMutation = useCallback(async (createTableInput: CreateTableInput) => {
    try {
      const { data } = await createTableMutation({
        variables: { createTableInput },
      });
      if (!data?.createTable) {
        return null;
      }
      return data?.createTable;
    } catch (error: unknown) {
      return null;
    }
  }, [createTableMutation]);

  return [executeCreateTableMutation, state];
};
