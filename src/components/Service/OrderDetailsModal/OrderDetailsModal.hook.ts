import { useState } from 'react';
import { useUpdateOrderDishMutation } from '../../../basics/graphql/mutations/orders/updateOrderDish.ts';
import { OrderDishStatus } from '../../../generated/zesty.types.ts';

const useOrderDetailsModal = (onRefresh: Function) => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const [executeUpdateOrderDish] = useUpdateOrderDishMutation();

  const handleStatusChange = async (orderDishId: string, newStatus: OrderDishStatus) => {
    try {
      const updatedOrderDish = await executeUpdateOrderDish(orderDishId, {
        status: newStatus,
      });

      if (updatedOrderDish) {
        setSnackbarMessage('Dish status updated successfully');
        setSnackbarOpen(true);
        onRefresh();
      } else {
        setSnackbarMessage('Failed to update dish status');
        setSnackbarOpen(true);
      }
    } catch (error) {
      setSnackbarMessage('Failed to update dish status');
      setSnackbarOpen(true);
    }
  };

  return {
    handleStatusChange,
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
  };
};

export default useOrderDetailsModal;
