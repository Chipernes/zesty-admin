import { OrderDish, OrderDishStatus, TableSection } from '../../../generated/zesty.types.ts';

export type KitchenFilters = {
  section: TableSection | null;
};

export type KanbanColumn = {
  status: OrderDishStatus;
  title: string;
  color: string;
  items: OrderDish[];
};
