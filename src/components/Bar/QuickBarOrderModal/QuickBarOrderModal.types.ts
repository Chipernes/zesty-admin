import { Dish, Staff, Table } from '../../../generated/zesty.types.ts';

export type QuickBarOrderModalProps = {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
};

export type SelectedDrink = {
  dishId: string;
  dish: Dish;
  quantity: number;
};

export type BarOrderData = {
  dishes: Dish[];
  tables: Table[];
  staff: Staff[];
  loading: boolean;
};
