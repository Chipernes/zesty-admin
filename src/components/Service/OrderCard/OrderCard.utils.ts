import { OrderStatus } from '../../../generated/zesty.types.ts';

export const getStatusColor = (status: OrderStatus): 'default' | 'primary' | 'success' | 'error' | 'warning' => {
  switch (status) {
    case OrderStatus.OPEN:
      return 'primary';
    case OrderStatus.IN_PROGRESS:
      return 'warning';
    case OrderStatus.COMPLETED:
      return 'success';
    case OrderStatus.CANCELLED:
      return 'error';
    default:
      return 'default';
  }
};

export const getStatusLabel = (status: OrderStatus): string => {
  switch (status) {
    case OrderStatus.OPEN:
      return 'Open';
    case OrderStatus.IN_PROGRESS:
      return 'In Progress';
    case OrderStatus.COMPLETED:
      return 'Completed';
    case OrderStatus.CANCELLED:
      return 'Cancelled';
    default:
      return status;
  }
};

export const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};
