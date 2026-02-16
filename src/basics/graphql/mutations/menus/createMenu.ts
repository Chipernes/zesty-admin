import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Menu, CreateMenuInput } from '../../../../generated/zesty.types.ts';

export const createMenuMutationCall = gql`
  mutation CreateMenu($createMenuInput: CreateMenuInput!) {
    createMenu(createMenuInput: $createMenuInput) {
      _id
      title
      type
      created
      updated
    }
  }
`;

export type UseCreateMenuMutationResponse = {
  createMenu: Menu;
};

export type UseCreateMenuMutation = [
  (createMenuInput: CreateMenuInput) => Promise<Menu | null>,
  MutationResult<UseCreateMenuMutationResponse>,
];

export const useCreateMenuMutation = (): UseCreateMenuMutation => {
  const [createMenuMutation, state] = useMutation<UseCreateMenuMutationResponse>(createMenuMutationCall);

  const executeCreateMenuMutation = useCallback(async (createMenuInput: CreateMenuInput) => {
    try {
      const { data } = await createMenuMutation({
        variables: { createMenuInput },
      });
      if (!data?.createMenu) {
        return null;
      }
      return data?.createMenu;
    } catch (error: unknown) {
      return null;
    }
  }, [createMenuMutation]);

  return [executeCreateMenuMutation, state];
};
