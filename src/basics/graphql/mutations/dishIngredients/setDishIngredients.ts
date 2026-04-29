import { gql, useMutation } from '@apollo/client';
import { DishIngredient, DishIngredientItemInput } from '../../../../generated/zesty.types.ts';

const SET_DISH_INGREDIENTS = gql`
  mutation SetDishIngredients($input: SetDishIngredientsInput!) {
    setDishIngredients(input: $input) {
      _id
      quantity
      ingredient {
        _id
        title
        unit
      }
      semiFinishedProduct {
        _id
        title
        unit
      }
    }
  }
`;

type ResultType = {
  setDishIngredients: DishIngredient[];
};

type SetDishIngredientsInput = {
  dishId: string;
  ingredients: DishIngredientItemInput[];
};

type UseSetDishIngredientsMutation = () => [
  (input: SetDishIngredientsInput) => Promise<DishIngredient[] | null>,
  { loading: boolean },
];

export const useSetDishIngredientsMutation: UseSetDishIngredientsMutation = () => {
  const [mutate, { loading }] = useMutation<ResultType>(SET_DISH_INGREDIENTS);

  const execute = async (input: SetDishIngredientsInput): Promise<DishIngredient[] | null> => {
    try {
      const result = await mutate({ variables: { input } });
      return result.data?.setDishIngredients || null;
    } catch {
      return null;
    }
  };

  return [execute, { loading }];
};

export default useSetDishIngredientsMutation;
