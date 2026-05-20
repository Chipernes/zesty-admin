import { useState, useMemo, useCallback } from 'react';
import { useAssignOrderDishCookMutation } from '../../../basics/graphql/mutations/kitchen/assignOrderDishCook.ts';
import { useUpdateOrderDishStatusMutation } from '../../../basics/graphql/mutations/kitchen/updateOrderDishStatus.ts';
import { useCheckDishAvailability } from '../../../basics/graphql/queries/dishIngredients/checkDishAvailability.ts';
import useGetAllStaff from '../../../basics/graphql/queries/kitchen/getAllStaff.ts';
import useGetKitchenOrderDishes from '../../../basics/graphql/queries/kitchen/getKitchenOrderDishes.ts';
import { OrderDish, OrderDishStatus, StaffPosition, StaffStatus, TableSection, MissingItem } from '../../../generated/zesty.types.ts';
import { KanbanColumn } from './Kitchen.types.ts';
import { groupByStatus, getNextStatus, getPreviousStatus } from './Kitchen.utils.ts';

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
  const [missingItemsDialogOpen, setMissingItemsDialogOpen] = useState(false);
  const [currentMissingItems, setCurrentMissingItems] = useState<MissingItem[]>([]);
  const [pendingCookAction, setPendingCookAction] = useState<{ dishId: string; cookId: string } | null>(null);

  const [executeUpdateStatus] = useUpdateOrderDishStatusMutation();
  const [executeAssignCook] = useAssignOrderDishCookMutation();
  const { check: checkAvailability } = useCheckDishAvailability();

  const handleAdvanceStatus = useCallback(async (dishId: string, currentStatus: OrderDishStatus) => {
    if (currentStatus === OrderDishStatus.PENDING) {
      return;
    }

    const nextStatus = getNextStatus(currentStatus);
    if (!nextStatus) return;

    const result = await executeUpdateStatus(dishId, nextStatus);
    if (result) {
      setSnackbarMessage('Страву позначено як готову');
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
      setSnackbarMessage('Статус страви повернуто');
      setSnackbarOpen(true);
      await refetch();
    } else {
      setSnackbarMessage('Помилка при поверненні статусу');
      setSnackbarOpen(true);
    }
  }, [executeUpdateStatus, refetch]);

  const proceedWithCooking = useCallback(async (dishId: string, cookId: string) => {
    const assignResult = await executeAssignCook(dishId, cookId);
    if (!assignResult) {
      setSnackbarMessage('Помилка при призначенні кухаря');
      setSnackbarOpen(true);
      return;
    }

    const statusResult = await executeUpdateStatus(dishId, OrderDishStatus.COOKING);
    if (statusResult) {
      setSnackbarMessage('Страву взято в роботу');
      setSnackbarOpen(true);
      setAssignCookModalDish(null);
      await refetch();
    } else {
      setSnackbarMessage('Помилка при оновленні статусу');
      setSnackbarOpen(true);
    }
  }, [executeAssignCook, executeUpdateStatus, refetch]);

  const handleStartCookingWithCook = useCallback(async (orderDishId: string, cookId: string, dishId: string, quantity: number) => {
    const availability = await checkAvailability(dishId, quantity);

    if (availability && !availability.isAvailable && availability.missingItems.length > 0) {
      setCurrentMissingItems(availability.missingItems);
      setPendingCookAction({ dishId: orderDishId, cookId });
      setMissingItemsDialogOpen(true);
      return;
    }

    await proceedWithCooking(orderDishId, cookId);
  }, [checkAvailability, proceedWithCooking]);

  const handleCloseMissingItemsDialog = useCallback(() => {
    setMissingItemsDialogOpen(false);
    setCurrentMissingItems([]);
    setPendingCookAction(null);
  }, []);

  const handleProceedAnyway = useCallback(async () => {
    if (pendingCookAction) {
      await proceedWithCooking(pendingCookAction.dishId, pendingCookAction.cookId);
    }
    handleCloseMissingItemsDialog();
  }, [pendingCookAction, proceedWithCooking, handleCloseMissingItemsDialog]);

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
    missingItemsDialogOpen,
    currentMissingItems,
    handleAdvanceStatus,
    handleRevertStatus,
    handleStartCookingWithCook,
    handleOpenAssignCookModal,
    handleCloseAssignCookModal,
    handleCloseMissingItemsDialog,
    handleProceedAnyway,
  };
};

export { useKitchenData, useKitchenColumns, useKitchenHandlers };
