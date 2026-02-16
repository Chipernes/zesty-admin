import { useState } from 'react';
import { useCreateOrderDishMutation } from '../../../basics/graphql/mutations/orders/createOrderDish.ts';
import { useUpdateOrderDishMutation } from '../../../basics/graphql/mutations/orders/updateOrderDish.ts';
import { OrderDishStatus, DishStatus, Order, Dish } from '../../../generated/zesty.types.ts';

const useOrderDetailsModal = (onRefresh: () => void, order: Order, allDishes: Dish[]) => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [error, setError] = useState('');
  const [isAddingDish, setIsAddingDish] = useState(false);
  const [selectedDish, setSelectedDish] = useState('');
  const [quantity, setQuantity] = useState(1);

  const [executeUpdateOrderDish] = useUpdateOrderDishMutation();
  const [executeCreateOrderDish] = useCreateOrderDishMutation();

  // Get available dishes (exclude already added dishes)
  const availableDishes = allDishes.filter(
    (dish) => dish.status === DishStatus.AVAILABLE,
  );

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
    } catch {
      setSnackbarMessage('Failed to update dish status');
      setSnackbarOpen(true);
    }
  };

  const handleAddDish = async () => {
    setError('');

    if (!selectedDish) {
      setError('Please select a dish');
      return;
    }

    if (quantity < 1) {
      setError('Quantity must be at least 1');
      return;
    }

    try {
      const selectedDishData = allDishes.find((dish) => dish._id === selectedDish);
      if (!selectedDishData) {
        setError('Selected dish not found');
        return;
      }

      const newOrderDish = await executeCreateOrderDish({
        order: order._id,
        dish: selectedDish,
        staff: order.staff._id,
        quantity,
        price: selectedDishData.price,
        status: OrderDishStatus.PENDING,
        paymentMethod: order.paymentMethod,
      });

      if (newOrderDish) {
        setSnackbarMessage('Dish added successfully');
        setSnackbarOpen(true);
        setSelectedDish('');
        setQuantity(1);
        setIsAddingDish(false);
        onRefresh();
      } else {
        setError('Failed to add dish');
      }
    } catch (err) {
      setError('Failed to add dish. Please try again.');
    }
  };

  const handleCancelAddDish = () => {
    setSelectedDish('');
    setQuantity(1);
    setError('');
    setIsAddingDish(false);
  };

  const handleOpenAddDish = () => {
    setIsAddingDish(true);
    setError('');
  };

  return {
    handleStatusChange,
    handleAddDish,
    handleCancelAddDish,
    handleOpenAddDish,
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
    error,
    setError,
    isAddingDish,
    selectedDish,
    setSelectedDish,
    quantity,
    setQuantity,
    availableDishes,
  };
};

export default useOrderDetailsModal;
