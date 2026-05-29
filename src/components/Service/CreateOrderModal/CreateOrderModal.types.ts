import { Dish, Order, Staff, Table } from '../../../generated/zesty.types.ts';

export type CreateOrderModalProps = {
  open: boolean;
  onClose: () => void;
  dishes: Dish[];
  tables: Table[];
  staff: Staff[];
  orders: Order[];
  onSuccess: () => void;
};

export type SelectedDish = {
  dishId: string;
  dish: Dish;
  quantity: number;
};
