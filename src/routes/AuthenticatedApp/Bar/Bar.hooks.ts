import { useState, useMemo, useCallback } from 'react';
import { useUpdateOrderDishStatusMutation } from '../../../basics/graphql/mutations/kitchen/updateOrderDishStatus.ts';
import useGetAllStaff from '../../../basics/graphql/queries/bar/getAllStaff.ts';
import useGetBarOrderDishes from '../../../basics/graphql/queries/bar/getBarOrderDishes.ts';
import { OrderDish, OrderDishStatus, StaffPosition, StaffStatus, TableSection } from '../../../generated/zesty.types.ts';
import { KanbanColumn } from './Bar.types.ts';
import { groupByStatus, getNextStatus, getPreviousStatus } from './Bar.utils.ts';

const useBarData = (sectionFilter: TableSection | null) => {
  const {
    data: orderDishes,
    loading: dishesLoading,
    error: dishesError,
    refetch,
  } = useGetBarOrderDishes({
    pollInterval: 10000,
    section: sectionFilter,
  });

  const { data: allStaff, loading: staffLoading } = useGetAllStaff();

  const bartenders = useMemo(
    () => allStaff.filter(
      (s) => s.position === StaffPosition.BARTENDER && s.status === StaffStatus.ACTIVE,
    ),
    [allStaff],
  );

  return {
    orderDishes,
    bartenders,
    loading: dishesLoading || staffLoading,
    error: dishesError,
    refetch,
  };
};

const useBarColumns = (orderDishes: OrderDish[]) => {
  const columns: KanbanColumn[] = useMemo(
    () => groupByStatus(orderDishes),
    [orderDishes],
  );

  return { columns };
};

const useBarHandlers = (refetch: () => void) => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const [executeUpdateStatus] = useUpdateOrderDishStatusMutation();

  const handleAdvanceStatus = useCallback(async (dishId: string, currentStatus: OrderDishStatus) => {
    const nextStatus = getNextStatus(currentStatus);
    if (!nextStatus) return;

    const result = await executeUpdateStatus(dishId, nextStatus);
    if (result) {
      const message = nextStatus === OrderDishStatus.COOKING
        ? 'Напій взято в роботу'
        : 'Напій готовий';
      setSnackbarMessage(message);
      setSnackbarOpen(true);
      await refetch();
    } else {
      setSnackbarMessage('Помилка при оновленні статусу');
      setSnackbarOpen(true);
    }
  }, [executeUpdateStatus, refetch]);

  const handleRevertStatus = useCallback(async (dishId: string, currentStatus: OrderDishStatus) => {
    const prevStatus = getPreviousStatus(currentStatus);
    if (!prevStatus) return;

    const result = await executeUpdateStatus(dishId, prevStatus);
    if (result) {
      setSnackbarMessage('Статус напою повернуто');
      setSnackbarOpen(true);
      await refetch();
    } else {
      setSnackbarMessage('Помилка при поверненні статусу');
      setSnackbarOpen(true);
    }
  }, [executeUpdateStatus, refetch]);

  return {
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
    handleAdvanceStatus,
    handleRevertStatus,
  };
};

export { useBarData, useBarColumns, useBarHandlers };
