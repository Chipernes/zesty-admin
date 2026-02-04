import { useState, useMemo, useCallback } from 'react';
import { useAssignOrderDishCookMutation } from '../../../basics/graphql/mutations/kitchen/assignOrderDishCook.ts';
import { useUpdateOrderDishStatusMutation } from '../../../basics/graphql/mutations/kitchen/updateOrderDishStatus.ts';
import useGetAllStaff from '../../../basics/graphql/queries/kitchen/getAllStaff.ts';
import useGetKitchenOrderDishes from '../../../basics/graphql/queries/kitchen/getKitchenOrderDishes.ts';
import { OrderDish, OrderDishStatus, StaffPosition, StaffStatus, TableSection } from '../../../generated/zesty.types.ts';
import { KanbanColumn } from './Kitchen.types.ts';
import { groupByStatus, getNextStatus } from './Kitchen.utils.ts';

const useKitchenData = (sectionFilter: TableSection | null) => {
  const {
    data: orderDishes,
    loading: dishesLoading,
    error: dishesError,
    refetch,
  } = useGetKitchenOrderDishes({
    pollInterval: 10000,
    section: sectionFilter,
  });

  const { data: allStaff, loading: staffLoading } = useGetAllStaff();

  const cooks = useMemo(
    () => allStaff.filter(
      (s) => s.position === StaffPosition.COOK && s.status === StaffStatus.ACTIVE,
    ),
    [allStaff],
  );

  return {
    orderDishes,
    cooks,
    loading: dishesLoading || staffLoading,
    error: dishesError,
    refetch,
  };
};

const useKitchenColumns = (orderDishes: OrderDish[]) => {
  const columns: KanbanColumn[] = useMemo(
    () => groupByStatus(orderDishes),
    [orderDishes],
  );

  return { columns };
};

const useKitchenHandlers = (refetch: () => void) => {
  const [assignCookModalDish, setAssignCookModalDish] = useState<OrderDish | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const [executeUpdateStatus] = useUpdateOrderDishStatusMutation();
  const [executeAssignCook] = useAssignOrderDishCookMutation();

  const handleAdvanceStatus = useCallback(async (dishId: string, currentStatus: OrderDishStatus) => {
    const nextStatus = getNextStatus(currentStatus);
    if (!nextStatus) return;

    const result = await executeUpdateStatus(dishId, nextStatus);
    if (result) {
      setSnackbarMessage(
        nextStatus === OrderDishStatus.COOKING
          ? 'Страву взято в роботу'
          : 'Страву позначено як готову',
      );
      setSnackbarOpen(true);
      await refetch();
    } else {
      setSnackbarMessage('Помилка при оновленні статусу');
      setSnackbarOpen(true);
    }
  }, [executeUpdateStatus, refetch]);

  const handleAssignCook = useCallback(async (dishId: string, cookId: string) => {
    const result = await executeAssignCook(dishId, cookId);
    if (result) {
      setSnackbarMessage('Кухаря призначено');
      setSnackbarOpen(true);
      setAssignCookModalDish(null);
      await refetch();
    } else {
      setSnackbarMessage('Помилка при призначенні кухаря');
      setSnackbarOpen(true);
    }
  }, [executeAssignCook, refetch]);

  const handleOpenAssignCookModal = useCallback((dish: OrderDish) => {
    setAssignCookModalDish(dish);
  }, []);

  const handleCloseAssignCookModal = useCallback(() => {
    setAssignCookModalDish(null);
  }, []);

  return {
    assignCookModalDish,
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
    handleAdvanceStatus,
    handleAssignCook,
    handleOpenAssignCookModal,
    handleCloseAssignCookModal,
  };
};

export { useKitchenData, useKitchenColumns, useKitchenHandlers };
