import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Dish, UpdateDishInput } from '../../../../generated/zesty.types.ts';

export const updateDishMutationCall = gql`
  mutation UpdateDish($id: String!, $updateDishInput: UpdateDishInput!) {
    updateDish(id: $id, updateDishInput: $updateDishInput) {
      _id
      title
      description
      price
      photo
      status
      menu {
        _id
        title
      }
      created
      updated
    }
  }
`;

export type UseUpdateDishMutationResponse = {
  updateDish: Dish;
};

export type UseUpdateDishMutation = [
  (id: string, updateDishInput: UpdateDishInput) => Promise<Dish | null>,
  MutationResult<UseUpdateDishMutationResponse>,
];

export const useUpdateDishMutation = (): UseUpdateDishMutation => {
  const [updateDishMutation, state] = useMutation<UseUpdateDishMutationResponse>(updateDishMutationCall);

  const executeUpdateDishMutation = useCallback(async (id: string, updateDishInput: UpdateDishInput) => {
    try {
      const { data } = await updateDishMutation({
        variables: { id, updateDishInput },
      });
      if (!data?.updateDish) {
        return null;
      }
      return data?.updateDish;
    } catch (error: unknown) {
      return null;
    }
  }, [updateDishMutation]);

  return [executeUpdateDishMutation, state];
};
