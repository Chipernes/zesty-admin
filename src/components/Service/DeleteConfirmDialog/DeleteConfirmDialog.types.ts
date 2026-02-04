import { Order } from '../../../generated/zesty.types.ts';

export type DeleteConfirmDialogProps = {
  open: boolean;
  onClose: () => void;
  order: Order;
  onSuccess: () => void;
};
