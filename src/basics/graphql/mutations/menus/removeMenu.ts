import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Menu } from '../../../../generated/zesty.types.ts';

export const removeMenuMutationCall = gql`
  mutation RemoveMenu($id: String!) {
    removeMenu(id: $id) {
      _id
    }
  }
`;

export type UseRemoveMenuMutationResponse = {
  removeMenu: Menu;
};

export type UseRemoveMenuMutation = [
  (id: string) => Promise<Menu | null>,
  MutationResult<UseRemoveMenuMutationResponse>,
];

export const useRemoveMenuMutation = (): UseRemoveMenuMutation => {
  const [removeMenuMutation, state] = useMutation<UseRemoveMenuMutationResponse>(removeMenuMutationCall);

  const executeRemoveMenuMutation = useCallback(async (id: string) => {
    try {
      const { data } = await removeMenuMutation({
        variables: { id },
      });
      if (!data?.removeMenu) {
        return null;
      }
      return data?.removeMenu;
    } catch (error: unknown) {
      return null;
    }
  }, [removeMenuMutation]);

  return [executeRemoveMenuMutation, state];
};
