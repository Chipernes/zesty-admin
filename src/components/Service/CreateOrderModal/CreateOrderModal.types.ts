import { Dish, Staff, Table } from '../../../generated/zesty.types.ts';

export type CreateOrderModalProps = {
  open: boolean;
  onClose: () => void;
  dishes: Dish[];
  tables: Table[];
  staff: Staff[];
  onSuccess: () => void;
};

export type SelectedDish = {
  dishId: string;
  dish: Dish;
  quantity: number;
};
