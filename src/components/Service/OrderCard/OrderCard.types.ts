import { Order } from '../../../generated/zesty.types.ts';

export type OrderCardProps = {
  order: Order;
  onViewDetails: () => void;
  onEdit: () => void;
  onDelete: () => void;
};
