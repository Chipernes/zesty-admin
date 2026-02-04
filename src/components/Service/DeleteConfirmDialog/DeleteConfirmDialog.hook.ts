import { useState } from 'react';
import { useDeleteOrderMutation } from '../../../basics/graphql/mutations/orders/deleteOrder.ts';

const useDeleteConfirmDialog = (orderId: string, onSuccess: Function, onClose: Function) => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [error, setError] = useState('');

  const [executeDeleteOrder, { loading: deleteOrderLoading }] = useDeleteOrderMutation();

  const handleDelete = async () => {
    setError('');

    try {
      const success = await executeDeleteOrder(orderId);

      if (success) {
        setSnackbarMessage('Order deleted successfully');
        setSnackbarOpen(true);
        onClose();
        onSuccess();
      } else {
        setError('Failed to delete order. Please try again.');
      }
    } catch (err) {
      setError('Failed to delete order. Please try again.');
    }
  };

  return {
    handleDelete,
    deleteOrderLoading,
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
    error,
    setError,
  };
};

export default useDeleteConfirmDialog;
