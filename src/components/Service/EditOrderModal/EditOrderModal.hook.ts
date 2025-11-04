import { useMutation } from '@apollo/client';
import { useState, useEffect } from 'react';
import {
  Order,
  OrderStatus,
  OrderPaymentMethod,
} from '../../../generated/zesty.types.ts';
import { UPDATE_ORDER } from '../../../services/graphql/orders.graphql.ts';

const useEditOrderModal = (order: Order, onSuccess: Function, onClose: Function) => {
  const [selectedTable, setSelectedTable] = useState('');
  const [selectedStaff, setSelectedStaff] = useState('');
  const [status, setStatus] = useState<OrderStatus>(OrderStatus.OPEN);
  const [paymentMethod, setPaymentMethod] = useState<OrderPaymentMethod>(OrderPaymentMethod.CARD);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [error, setError] = useState('');

  const [updateOrder, { loading: updateOrderLoading }] = useMutation(UPDATE_ORDER);

  useEffect(() => {
    if (order) {
      setSelectedTable(order.table._id);
      setSelectedStaff(order.staff._id);
      setStatus(order.status);
      setPaymentMethod(order.paymentMethod);
    }
  }, [order]);

  const handleClose = () => {
    setError('');
    onClose();
  };

  const handleSubmit = async () => {
    setError('');

    // Validation
    if (!selectedTable) {
      setError('Please select a table');
      return;
    }
    if (!selectedStaff) {
      setError('Please select a staff member');
      return;
    }

    try {
      await updateOrder({
        variables: {
          id: order._id,
          updateOrderInput: {
            table: selectedTable,
            staff: selectedStaff,
            status,
            paymentMethod,
          },
        },
      });

      setSnackbarMessage('Order updated successfully');
      setSnackbarOpen(true);
      handleClose();
      onSuccess();
    } catch (err) {
      setError('Failed to update order. Please try again.');
    }
  };

  return {
    selectedTable,
    setSelectedTable,
    selectedStaff,
    setSelectedStaff,
    status,
    setStatus,
    paymentMethod,
    setPaymentMethod,
    handleSubmit,
    handleClose,
    updateOrderLoading,
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
    error,
    setError,
  };
};

export default useEditOrderModal;
