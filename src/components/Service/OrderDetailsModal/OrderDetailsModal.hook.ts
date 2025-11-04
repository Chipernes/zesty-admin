import { useMutation } from '@apollo/client';
import { useState } from 'react';
import { OrderDishStatus } from '../../../generated/zesty.types.ts';
import { UPDATE_ORDER_DISH } from '../../../services/graphql/orders.graphql.ts';

const useOrderDetailsModal = (onRefresh: Function) => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const [updateOrderDish] = useMutation(UPDATE_ORDER_DISH);

  const handleStatusChange = async (orderDishId: string, newStatus: OrderDishStatus) => {
    try {
      await updateOrderDish({
        variables: {
          id: orderDishId,
          updateOrderDishInput: {
            status: newStatus,
          },
        },
      });
      setSnackbarMessage('Dish status updated successfully');
      setSnackbarOpen(true);
      onRefresh();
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
