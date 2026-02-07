import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Dish } from '../../../../generated/zesty.types.ts';

export const removeDishMutationCall = gql`
  mutation RemoveDish($id: String!) {
    removeDish(id: $id) {
      _id
    }
  }
`;

export type UseRemoveDishMutationResponse = {
  removeDish: Dish;
};

export type UseRemoveDishMutation = [
  (id: string) => Promise<Dish | null>,
  MutationResult<UseRemoveDishMutationResponse>,
];

export const useRemoveDishMutation = (): UseRemoveDishMutation => {
  const [removeDishMutation, state] = useMutation<UseRemoveDishMutationResponse>(removeDishMutationCall);

  const executeRemoveDishMutation = useCallback(async (id: string) => {
    try {
      const { data } = await removeDishMutation({
        variables: { id },
      });
      if (!data?.removeDish) {
        return null;
      }
      return data?.removeDish;
    } catch (error: unknown) {
      return null;
    }
  }, [removeDishMutation]);

  return [executeRemoveDishMutation, state];
};
