import { useQuery } from '@apollo/client';
import { useState, useMemo } from 'react';
import { Order, OrderStatus, OrderDish, Dish, Table, Staff } from '../../../generated/zesty.types';
import {
  GET_ALL_ORDERS,
  GET_ALL_ORDER_DISHES,
  GET_ALL_DISHES,
  GET_ALL_TABLES,
  GET_ALL_STAFF,
} from '../../../services/graphql/orders.graphql';
import { SortOrder } from './OrderService.types';

type OrdersResponse = {
  findAllOrders: Order[];
};

type OrderDishesResponse = {
  findAllOrderDishes: OrderDish[];
};

type DishesResponse = {
  findAllDishes: Dish[];
};

type TablesResponse = {
  findAllTables: Table[];
};

type StaffResponse = {
  findAllStaff: Staff[];
};

const useOrderServiceData = () => {
  const {
    data: ordersData,
    loading: ordersLoading,
    error: ordersError,
    refetch: refetchOrders,
  } = useQuery<OrdersResponse>(GET_ALL_ORDERS, {
    pollInterval: 30000, // Poll every 30 seconds
  });

  const {
    data: orderDishesData,
    loading: orderDishesLoading,
    refetch: refetchOrderDishes,
  } = useQuery<OrderDishesResponse>(GET_ALL_ORDER_DISHES);

  const { data: dishesData } = useQuery<DishesResponse>(GET_ALL_DISHES);
  const { data: tablesData } = useQuery<TablesResponse>(GET_ALL_TABLES);
  const { data: staffData } = useQuery<StaffResponse>(GET_ALL_STAFF);

  return {
    ordersData,
    ordersLoading,
    ordersError,
    refetchOrders,
    orderDishesData,
    orderDishesLoading,
    refetchOrderDishes,
    dishesData,
    tablesData,
    staffData,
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
