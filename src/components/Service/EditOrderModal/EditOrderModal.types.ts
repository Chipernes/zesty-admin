import { Order, Table, Staff } from '../../../generated/zesty.types.ts';

export type EditOrderModalProps = {
  open: boolean;
  onClose: () => void;
  order: Order;
  tables: Table[];
  staff: Staff[];
  onSuccess: () => void;
};
