import { useState, useEffect } from 'react';
import { useUpdateOrderMutation } from '../../../basics/graphql/mutations/orders/updateOrder.ts';
import {
  Order,
  OrderStatus,
  OrderPaymentMethod,
} from '../../../generated/zesty.types.ts';

const useEditOrderModal = (order: Order, onSuccess: Function, onClose: Function) => {
  const [selectedTable, setSelectedTable] = useState('');
  const [selectedStaff, setSelectedStaff] = useState('');
  const [status, setStatus] = useState<OrderStatus>(OrderStatus.OPEN);
  const [paymentMethod, setPaymentMethod] = useState<OrderPaymentMethod>(OrderPaymentMethod.CARD);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [error, setError] = useState('');

  const [executeUpdateOrder, { loading: updateOrderLoading }] = useUpdateOrderMutation();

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
      const updatedOrder = await executeUpdateOrder(order._id, {
        table: selectedTable,
        staff: selectedStaff,
        status,
        paymentMethod,
      });

      if (updatedOrder) {
        setSnackbarMessage('Order updated successfully');
        setSnackbarOpen(true);
        handleClose();
        onSuccess();
      } else {
        setError('Failed to update order. Please try again.');
      }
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
