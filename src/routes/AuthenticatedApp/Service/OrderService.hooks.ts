import { useState, useMemo } from 'react';
import useGetAllDishes from '../../../basics/graphql/queries/dishes/getAllDishes';
import useGetAllOrdersPaginated from '../../../basics/graphql/queries/orders/getAllOrdersPaginated';
import useGetOrderDishesByOrderIds from '../../../basics/graphql/queries/orders/getOrderDishesByOrderIds';
import useGetAllStaff from '../../../basics/graphql/queries/staff/getAllStaff';
import useGetAllTables from '../../../basics/graphql/queries/tables/getAllTables';
import { Order, OrderStatus } from '../../../generated/zesty.types';
import { SortOrder } from './OrderService.types';

const ITEMS_PER_PAGE = 15;

type OrdersResponse = {
  findAllOrders: Order[];
};

const useOrderServiceData = () => {
  const [page, setPage] = useState(1);

  const {
    data: ordersData,
    loading: ordersLoading,
    error: ordersError,
    refetch: refetchOrders,
  } = useGetAllOrdersPaginated(
    { excludeStatuses: [OrderStatus.COMPLETED, OrderStatus.CANCELLED] },
    { page, limit: ITEMS_PER_PAGE },
    { pollInterval: 30000 },
  );

  const orderIds = useMemo(() => {
    if (!ordersData?.items) return [];
    return ordersData.items.map((order) => order._id);
  }, [ordersData?.items]);

  const {
    data: orderDishesData,
    loading: orderDishesLoading,
    refetch: refetchOrderDishes,
  } = useGetOrderDishesByOrderIds(orderIds);

  const { data: dishesData } = useGetAllDishes();
  const { data: tablesData } = useGetAllTables();
  const { data: staffData } = useGetAllStaff();

  const ordersDataFormatted = ordersData?.items ? { findAllOrders: ordersData.items } : undefined;
  const orderDishesDataFormatted = orderDishesData
    ? { findAllOrderDishes: orderDishesData }
    : undefined;
  const dishesDataFormatted = dishesData ? { findAllDishes: dishesData } : undefined;
  const tablesDataFormatted = tablesData ? { findAllTables: tablesData } : undefined;
  const staffDataFormatted = staffData ? { findAllStaff: staffData } : undefined;

  return {
    ordersData: ordersDataFormatted,
    ordersMeta: ordersData?.meta || null,
    ordersLoading,
    ordersError,
    refetchOrders,
    orderDishesData: orderDishesDataFormatted,
    orderDishesLoading,
    refetchOrderDishes,
    dishesData: dishesDataFormatted,
    tablesData: tablesDataFormatted,
    staffData: staffDataFormatted,
    page,
    setPage,
  };
};

const useOrderServiceFilters = (
  ordersData: OrdersResponse | undefined,
  searchTerm: string,
  statusFilter: OrderStatus | 'ALL',
  sortOrder: SortOrder,
) => {
  const filteredAndSortedOrders = useMemo(() => {
    if (!ordersData?.findAllOrders) return [];

    let filtered = [...ordersData.findAllOrders];

    // Apply status filter
    if (statusFilter !== 'ALL') {
      filtered = filtered.filter((order: Order) => order.status === statusFilter);
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter((order: Order) => {
        const searchLower = searchTerm.toLowerCase();
        const staffName = `${order.staff.firstName} ${order.staff.lastName}`.toLowerCase();
        const tableInfo = `${order.table.name} ${order.table.number}`.toLowerCase();
        return staffName.includes(searchLower) || tableInfo.includes(searchLower);
      });
    }

    // Sort by creation date
    filtered.sort((a: Order, b: Order) => {
      const dateA = new Date(a.created).getTime();
      const dateB = new Date(b.created).getTime();
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    });

    return filtered;
  }, [ordersData, statusFilter, searchTerm, sortOrder]);

  return { filteredAndSortedOrders };
};

const useOrderServiceHandlers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'ALL'>('ALL');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState<Order | null>(null);

  const handleOrderClick = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailsModalOpen(true);
  };

  const handleCreateOrder = () => {
    setIsCreateModalOpen(true);
  };

  const handleEditOrder = (order: Order) => {
    setSelectedOrder(order);
    setIsEditModalOpen(true);
  };

  const handleDeleteOrder = (order: Order) => {
    setOrderToDelete(order);
    setIsDeleteDialogOpen(true);
  };

  const handleStatusFilterChange = (event: { target: { value: OrderStatus | 'ALL' } }) => {
    setStatusFilter(event.target.value as OrderStatus | 'ALL');
  };

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  };

  const handleRefresh = (refetchOrders: () => void, refetchOrderDishes: () => void) => {
    refetchOrders();
    refetchOrderDishes();
  };

  const handleCloseDetailsModal = () => {
    setIsDetailsModalOpen(false);
    setSelectedOrder(null);
  };

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedOrder(null);
  };

  const handleCloseDeleteDialog = () => {
    setIsDeleteDialogOpen(false);
    setOrderToDelete(null);
  };

  return {
    // State
    searchTerm,
    setSearchTerm,
    statusFilter,
    sortOrder,
    selectedOrder,
    isDetailsModalOpen,
    isCreateModalOpen,
    isEditModalOpen,
    isDeleteDialogOpen,
    orderToDelete,
    // Handlers
    handleOrderClick,
    handleCreateOrder,
    handleEditOrder,
    handleDeleteOrder,
    handleStatusFilterChange,
    toggleSortOrder,
    handleRefresh,
    handleCloseDetailsModal,
    handleCloseCreateModal,
    handleCloseEditModal,
    handleCloseDeleteDialog,
  };
};

export { useOrderServiceData, useOrderServiceFilters, useOrderServiceHandlers };
