import { OrderStatus, OrderDishStatus } from '../../../generated/zesty.types.ts';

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

export const getDishStatusColor = (status: OrderDishStatus): 'default' | 'primary' | 'success' | 'error' | 'warning' | 'info' => {
  switch (status) {
    case OrderDishStatus.PENDING:
      return 'default';
    case OrderDishStatus.COOKING:
      return 'warning';
    case OrderDishStatus.READY:
      return 'info';
    case OrderDishStatus.SERVED:
      return 'success';
    case OrderDishStatus.CANCELLED:
      return 'error';
    default:
      return 'default';
  }
};

export const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleString('uk-UA', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};
