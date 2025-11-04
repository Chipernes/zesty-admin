import { useState } from 'react';

import { useCreateOrderMutation } from '../../../basics/graphql/mutations/orders/createOrder.ts';
import { useCreateOrderDishMutation } from '../../../basics/graphql/mutations/orders/createOrderDish.ts';
import {
  Dish,
  DishStatus,
  OrderDishStatus,
  OrderPaymentMethod,
  OrderStatus,
} from '../../../generated/zesty.types.ts';
import { SelectedDish } from './CreateOrderModal.types.ts';

const useCreateOrderModal = (dishes: Dish[], onSuccess: Function, onClose: Function) => {
  const [selectedTable, setSelectedTable] = useState('');
  const [selectedStaff, setSelectedStaff] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<OrderPaymentMethod>(OrderPaymentMethod.CARD);
  const [selectedDishes, setSelectedDishes] = useState<SelectedDish[]>([]);
  const [currentDish, setCurrentDish] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [error, setError] = useState('');

  const [executeCreateOrder, { loading: createOrderLoading }] = useCreateOrderMutation();
  const [executeCreateOrderDish] = useCreateOrderDishMutation();

  const availableDishes = dishes.filter(
    (dish) => dish.status === DishStatus.AVAILABLE,
  );

  const handleAddDish = () => {
    if (!currentDish) return;

    const selectedDish = dishes.find((dish) => dish._id === currentDish);
    if (!selectedDish) return;

    const existingSelectedDish = selectedDishes.find(
      (selected) => selected.dishId === currentDish,
    );

    if (existingSelectedDish) {
      setSelectedDishes(
        selectedDishes.map((selected) => (selected.dishId === currentDish
          ? { ...selected, quantity: selected.quantity + 1 }
          : selected)),
      );
    } else {
      setSelectedDishes([
        ...selectedDishes,
        { dishId: currentDish, dish: selectedDish, quantity: 1 },
      ]);
    }

    setCurrentDish('');
  };

  const handleRemoveDish = (dishId: string) => {
    setSelectedDishes(
      selectedDishes.filter((selected) => selected.dishId !== dishId),
    );
  };

  const handleQuantityChange = (dishId: string, change: number) => {
    setSelectedDishes(
      selectedDishes
        .map((selected) => {
          if (selected.dishId === dishId) {
            const newQuantity = selected.quantity + change;
            return newQuantity > 0 ? { ...selected, quantity: newQuantity } : selected;
          }
          return selected;
        })
        .filter((selected) => selected.quantity > 0),
    );
  };

  const calculateTotalPrice = (): number => {
    return selectedDishes.reduce(
      (total, selected) => total + selected.dish.price * selected.quantity,
      0,
    );
  };

  const handleClose = () => {
    setSelectedTable('');
    setSelectedStaff('');
    setPaymentMethod(OrderPaymentMethod.CARD);
    setSelectedDishes([]);
    setCurrentDish('');
    setError('');
    onClose();
  };

  const handleSubmit = async () => {
    setError('');

    if (!selectedTable) {
      setError('Please select a table');
      return;
    }

    if (!selectedStaff) {
      setError('Please select a staff member');
      return;
    }

    if (selectedDishes.length === 0) {
      setError('Please add at least one dish');
      return;
    }

    try {
      const createdOrder = await executeCreateOrder({
        table: selectedTable,
        staff: selectedStaff,
        status: OrderStatus.OPEN,
        totalPrice: calculateTotalPrice(),
        paymentMethod,
      });

      const createdOrderId = createdOrder?._id;
      if (!createdOrderId) {
        throw new Error('Failed to create order');
      }

      await Promise.all(
        selectedDishes.map((selected) => executeCreateOrderDish({
          order: createdOrderId,
          dish: selected.dishId,
          staff: selectedStaff,
          quantity: selected.quantity,
          price: selected.dish.price,
          status: OrderDishStatus.PENDING,
          paymentMethod,
        })),
      );

      setSnackbarMessage('Order created successfully');
      setSnackbarOpen(true);
      handleClose();
      onSuccess();
    } catch (err) {
      setError('Failed to create order. Please try again.');
    }
  };

  return {
    handleClose,
    error,
    setError,
    selectedTable,
    setSelectedTable,
    selectedStaff,
    setSelectedStaff,
    paymentMethod,
    setPaymentMethod,
    currentDish,
    setCurrentDish,
    availableDishes,
    handleAddDish,
    selectedDishes,
    handleQuantityChange,
    calculateTotalPrice,
    handleSubmit,
    handleRemoveDish,
    createOrderLoading,
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
  };
};

export default useCreateOrderModal;
