import { ApolloError, gql, useQuery } from '@apollo/client';
import { OrderDish, OrderDishStatus, TableSection } from '../../../../generated/zesty.types.ts';

const GET_BAR_ORDER_DISHES = gql`
  query BarOrderDishes($statuses: [OrderDishStatus!], $section: TableSection) {
    barOrderDishes(statuses: $statuses, section: $section) {
      _id
      status
      quantity
      price
      created
      updated
      prepared
      paymentMethod
      source
      dish {
        _id
        title
        price
      }
      order {
        _id
        status
        totalPrice
        created
        paymentMethod
        table {
          _id
          name
          number
          section
        }
        staff {
          _id
          firstName
          lastName
        }
      }
      staff {
        _id
        firstName
        lastName
        position
      }
    }
  }
`;

type ResultType = {
  barOrderDishes: OrderDish[];
};

type UseGetBarOrderDishesOptions = {
  pollInterval?: number;
  statuses?: OrderDishStatus[];
  section?: TableSection | null;
};

type UseGetBarOrderDishes = (options?: UseGetBarOrderDishesOptions) => {
  loading: boolean;
  error?: ApolloError;
  data: OrderDish[];
  refetch: () => void;
};

const useGetBarOrderDishes: UseGetBarOrderDishes = (options = {}) => {
  const { pollInterval = 10000, statuses, section } = options;

  const variables: Record<string, unknown> = {};
  if (statuses && statuses.length > 0) variables.statuses = statuses;
  if (section) variables.section = section;

  const { data, loading, error, refetch } = useQuery<ResultType>(GET_BAR_ORDER_DISHES, {
    fetchPolicy: 'cache-and-network',
    pollInterval,
    variables,
  });

  return {
    data: data?.barOrderDishes || [],
    loading,
    error,
    refetch,
  };
};

export default useGetBarOrderDishes;
