import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Menu, UpdateMenuInput } from '../../../../generated/zesty.types.ts';

export const updateMenuMutationCall = gql`
  mutation UpdateMenu($id: String!, $updateMenuInput: UpdateMenuInput!) {
    updateMenu(id: $id, updateMenuInput: $updateMenuInput) {
      _id
      title
      type
      created
      updated
    }
  }
`;

export type UseUpdateMenuMutationResponse = {
  updateMenu: Menu;
};

export type UseUpdateMenuMutation = [
  (id: string, updateMenuInput: UpdateMenuInput) => Promise<Menu | null>,
  MutationResult<UseUpdateMenuMutationResponse>,
];

export const useUpdateMenuMutation = (): UseUpdateMenuMutation => {
  const [updateMenuMutation, state] = useMutation<UseUpdateMenuMutationResponse>(updateMenuMutationCall);

  const executeUpdateMenuMutation = useCallback(async (id: string, updateMenuInput: UpdateMenuInput) => {
    try {
      const { data } = await updateMenuMutation({
        variables: { id, updateMenuInput },
      });
      if (!data?.updateMenu) {
        return null;
      }
      return data?.updateMenu;
    } catch (error: unknown) {
      return null;
    }
  }, [updateMenuMutation]);

  return [executeUpdateMenuMutation, state];
};
