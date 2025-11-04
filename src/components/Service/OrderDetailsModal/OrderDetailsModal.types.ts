import { Order, OrderDish } from '../../../generated/zesty.types.ts';

export type OrderDetailsModalProps = {
  open: boolean;
  onClose: () => void;
  order: Order;
  orderDishes: OrderDish[];
  onRefresh: () => void;
};
