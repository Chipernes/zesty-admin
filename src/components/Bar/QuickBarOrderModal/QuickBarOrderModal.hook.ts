import { useState, useMemo } from 'react';
import { useCreateOrderMutation } from '../../../basics/graphql/mutations/orders/createOrder.ts';
import { useCreateOrderDishMutation } from '../../../basics/graphql/mutations/orders/createOrderDish.ts';
import useGetAllStaff from '../../../basics/graphql/queries/bar/getAllStaff.ts';
import useGetAllDishes from '../../../basics/graphql/queries/dishes/getAllDishes.ts';
import useGetAllTables from '../../../basics/graphql/queries/tables/getAllTables.ts';
import {
  DishStatus,
  OrderDishSource,
  OrderDishStatus,
  OrderStatus,
  StaffPosition,
  StaffStatus,
  TableSection,
} from '../../../generated/zesty.types.ts';
import { SelectedDrink } from './QuickBarOrderModal.types.ts';

const useQuickBarOrderModal = (onSuccess: () => void, onClose: () => void) => {
  const [selectedTable, setSelectedTable] = useState('');
  const [selectedStaff, setSelectedStaff] = useState('');
  const [selectedDrinks, setSelectedDrinks] = useState<SelectedDrink[]>([]);
  const [currentDrink, setCurrentDrink] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [error, setError] = useState('');

  const { data: allDishes, loading: dishesLoading } = useGetAllDishes();
  const { data: allTables, loading: tablesLoading } = useGetAllTables();
  const { data: allStaff, loading: staffLoading } = useGetAllStaff();

  const [executeCreateOrder, { loading: createOrderLoading }] = useCreateOrderMutation();
  const [executeCreateOrderDish] = useCreateOrderDishMutation();

  const drinks = useMemo(
    () => allDishes.filter(
      (dish) => dish.status === DishStatus.AVAILABLE && dish.menu?.type === 'drinks',
    ),
    [allDishes],
  );

  const barTables = useMemo(
    () => allTables.filter(
      (table) => table.section === TableSection.BAR && table.status !== 'OUT_OF_SERVICE',
    ),
    [allTables],
  );

  const bartenders = useMemo(
    () => allStaff.filter(
      (s) => s.position === StaffPosition.BARTENDER && s.status === StaffStatus.ACTIVE,
    ),
    [allStaff],
  );

  const loading = dishesLoading || tablesLoading || staffLoading;

  const handleAddDrink = () => {
    if (!currentDrink) return;

    const selectedDish = drinks.find((dish) => dish._id === currentDrink);
    if (!selectedDish) return;

    const existingDrink = selectedDrinks.find(
      (selected) => selected.dishId === currentDrink,
    );

    if (existingDrink) {
      setSelectedDrinks(
        selectedDrinks.map((selected) => (selected.dishId === currentDrink
          ? { ...selected, quantity: selected.quantity + 1 }
          : selected)),
      );
    } else {
      setSelectedDrinks([
        ...selectedDrinks,
        { dishId: currentDrink, dish: selectedDish, quantity: 1 },
      ]);
    }

    setCurrentDrink('');
  };

  const handleRemoveDrink = (dishId: string) => {
    setSelectedDrinks(
      selectedDrinks.filter((selected) => selected.dishId !== dishId),
    );
  };

  const handleQuantityChange = (dishId: string, change: number) => {
    setSelectedDrinks(
      selectedDrinks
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

  const calculateTotalPrice = (): number => selectedDrinks.reduce(
    (total, selected) => total + selected.dish.price * selected.quantity,
    0,
  );

  const handleClose = () => {
    setSelectedTable('');
    setSelectedStaff('');
    setSelectedDrinks([]);
    setCurrentDrink('');
    setError('');
    onClose();
  };

  const handleSubmit = async () => {
    setError('');

    if (!selectedTable) {
      setError('Оберіть столик');
      return;
    }

    if (!selectedStaff) {
      setError('Оберіть бармена');
      return;
    }

    if (selectedDrinks.length === 0) {
      setError('Додайте хоча б один напій');
      return;
    }

    try {
      const createdOrder = await executeCreateOrder({
        table: selectedTable,
        staff: selectedStaff,
        status: OrderStatus.OPEN,
        totalPrice: calculateTotalPrice(),
      });

      const createdOrderId = createdOrder?._id;
      if (!createdOrderId) {
        throw new Error('Failed to create order');
      }

      await Promise.all(
        selectedDrinks.map((selected) => executeCreateOrderDish({
          order: createdOrderId,
          dish: selected.dishId,
          staff: selectedStaff,
          quantity: selected.quantity,
          price: selected.dish.price,
          status: OrderDishStatus.PENDING,
          source: OrderDishSource.BAR,
        })),
      );

      setSnackbarMessage('Замовлення створено');
      setSnackbarOpen(true);
      handleClose();
      onSuccess();
    } catch (err) {
      setError('Помилка при створенні замовлення');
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
    currentDrink,
    setCurrentDrink,
    drinks,
    barTables,
    bartenders,
    handleAddDrink,
    selectedDrinks,
    handleQuantityChange,
    calculateTotalPrice,
    handleSubmit,
    handleRemoveDrink,
    createOrderLoading,
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
    loading,
  };
};

export default useQuickBarOrderModal;
