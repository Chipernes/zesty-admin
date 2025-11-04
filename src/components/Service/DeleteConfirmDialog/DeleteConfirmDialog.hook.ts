import { useMutation } from '@apollo/client';
import { useState } from 'react';
import { DELETE_ORDER } from '../../../services/graphql/orders.graphql.ts';

const useDeleteConfirmDialog = (orderId: string, onSuccess: Function, onClose: Function) => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [error, setError] = useState('');

  const [deleteOrder, { loading: deleteOrderLoading }] = useMutation(DELETE_ORDER);

  const handleDelete = async () => {
    setError('');

    try {
      await deleteOrder({
        variables: {
          id: orderId,
        },
      });

      setSnackbarMessage('Order deleted successfully');
      setSnackbarOpen(true);
      onClose();
      onSuccess();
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
