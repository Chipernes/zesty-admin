import { gql, MutationResult, useMutation } from '@apollo/client';
import { useCallback } from 'react';
import { Dish, CreateDishInput } from '../../../../generated/zesty.types.ts';

export const createDishMutationCall = gql`
  mutation CreateDish($createDishInput: CreateDishInput!) {
    createDish(createDishInput: $createDishInput) {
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

export type UseCreateDishMutationResponse = {
  createDish: Dish;
};

export type UseCreateDishMutation = [
  (createDishInput: CreateDishInput) => Promise<Dish | null>,
  MutationResult<UseCreateDishMutationResponse>,
];

export const useCreateDishMutation = (): UseCreateDishMutation => {
  const [createDishMutation, state] = useMutation<UseCreateDishMutationResponse>(createDishMutationCall);

  const executeCreateDishMutation = useCallback(async (createDishInput: CreateDishInput) => {
    try {
      const { data } = await createDishMutation({
        variables: { createDishInput },
      });
      if (!data?.createDish) {
        return null;
      }
      return data?.createDish;
    } catch (error: unknown) {
      return null;
    }
  }, [createDishMutation]);

  return [executeCreateDishMutation, state];
};
