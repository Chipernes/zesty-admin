import { Order, OrderDish, Dish } from '../../../generated/zesty.types.ts';

export type OrderDetailsModalProps = {
  open: boolean;
  onClose: () => void;
  order: Order;
  orderDishes: OrderDish[];
  dishes: Dish[];
  onRefresh: () => void;
};
