import { Add as AddIcon, Sort as SortIcon } from '@mui/icons-material';
import {
  Box,
  Typography,
  Button,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  IconButton,
  Tooltip,
  CircularProgress,
  Alert,
  Pagination,
} from '@mui/material';
import CreateOrderModal from '../../../components/Service/CreateOrderModal/CreateOrderModal.tsx';
import DeleteConfirmDialog from '../../../components/Service/DeleteConfirmDialog/DeleteConfirmDialog.tsx';
import EditOrderModal from '../../../components/Service/EditOrderModal/EditOrderModal.tsx';
import OrderCard from '../../../components/Service/OrderCard/OrderCard.tsx';
import OrderDetailsModal from '../../../components/Service/OrderDetailsModal/OrderDetailsModal.tsx';
import { Order, OrderStatus } from '../../../generated/zesty.types';
import { useOrderServiceData, useOrderServiceFilters, useOrderServiceHandlers } from './OrderService.hooks';
import { getOrderDishes } from './OrderService.utils';

const OrderService = () => {
  const {
    ordersData,
    ordersMeta,
    ordersLoading,
    ordersError,
    refetchOrders,
    orderDishesData,
    orderDishesLoading,
    refetchOrderDishes,
    dishesData,
    tablesData,
    staffData,
    setPage,
  } = useOrderServiceData();

  const {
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
    handleOrderClick,
    handleCreateOrder,
    handleEditOrder,
    handleDeleteOrder,
    handleStatusFilterChange,
    toggleSortOrder,
    handleRefresh: handleRefreshInternal,
    handleCloseDetailsModal,
    handleCloseCreateModal,
    handleCloseEditModal,
    handleCloseDeleteDialog,
  } = useOrderServiceHandlers();

  const { filteredAndSortedOrders } = useOrderServiceFilters(
    ordersData,
    searchTerm,
    statusFilter,
    sortOrder,
  );

  const handleRefresh = () => {
    handleRefreshInternal(refetchOrders, refetchOrderDishes);
  };

  if (ordersLoading || orderDishesLoading) {
    return (
      <Box className="flex justify-center items-center h-screen">
        <CircularProgress size={ 60 } />
      </Box>
    );
  }

  if (ordersError) {
    return (
      <Box className="p-4">
        <Alert severity="error">
          Error loading orders: { ordersError.message }
        </Alert>
      </Box>
    );
  }

  return (
    <Box className="p-6 bg-gray-50 min-h-screen">
      { /* Header */ }
      <Box className="mb-6">
        <Typography variant="h4" component="h1" className="mb-2 font-bold">
          Order Service
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage restaurant orders and track their status
        </Typography>
      </Box>

      <Box className="bg-white p-4 rounded-lg shadow-sm mb-6">
        <Box className="flex flex-wrap gap-4 items-center">
          <TextField
            label="Search by customer or table"
            variant="outlined"
            size="small"
            value={ searchTerm }
            onChange={ (e) => setSearchTerm(e.target.value) }
            className="flex-grow md:flex-grow-0 md:w-64"
          />

          <FormControl size="small" className="w-40">
            <InputLabel>Status</InputLabel>
            <Select
              value={ statusFilter }
              label="Status"
              onChange={ (e) => handleStatusFilterChange(e) }
            >
              <MenuItem value="ALL">All Statuses</MenuItem>
              <MenuItem value={ OrderStatus.OPEN }>Open</MenuItem>
              <MenuItem value={ OrderStatus.IN_PROGRESS }>In Progress</MenuItem>
            </Select>
          </FormControl>

          <Tooltip title={ `Sort by date: ${sortOrder === 'asc' ? 'Oldest first' : 'Newest first'}` }>
            <IconButton onClick={ toggleSortOrder } color="primary">
              <SortIcon />
            </IconButton>
          </Tooltip>

          <Box className="flex-grow" />

          <Button
            variant="outlined"
            onClick={ handleRefresh }
            className="mr-2"
          >
            Refresh
          </Button>

          <Button
            variant="contained"
            startIcon={ <AddIcon /> }
            onClick={ handleCreateOrder }
          >
            New Order
          </Button>
        </Box>
      </Box>

      {
        filteredAndSortedOrders.length === 0 ? (
          <Box className="bg-white p-8 rounded-lg shadow-sm text-center">
            <Typography variant="h6" color="text.secondary">
            No orders found
            </Typography>
            <Typography variant="body2" color="text.secondary" className="mt-2">
              {
                statusFilter !== 'ALL' || searchTerm
                  ? 'Try adjusting your filters'
                  : 'Create a new order to get started'
              }
            </Typography>
          </Box>
        ) : (
          <>
            <Box className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {
                filteredAndSortedOrders.map((order: Order) => (
                  <OrderCard
                    key={ order._id }
                    order={ order }
                    onViewDetails={ () => handleOrderClick(order) }
                    onEdit={ () => handleEditOrder(order) }
                    onDelete={ () => handleDeleteOrder(order) }
                  />
                ))
              }
            </Box>

            {
              ordersMeta && ordersMeta.totalPages > 1 && (
                <Box className="flex justify-center items-center mt-6 gap-4">
                  <Typography variant="body2" color="text.secondary">
                    { `Showing ${filteredAndSortedOrders.length} of ${ordersMeta.total} orders` }
                  </Typography>
                  <Pagination
                    count={ ordersMeta.totalPages }
                    page={ ordersMeta.page }
                    onChange={ (_, newPage) => setPage(newPage) }
                    color="primary"
                  />
                </Box>
              )
            }
          </>
        )
      }

      {
        selectedOrder && (
          <OrderDetailsModal
            open={ isDetailsModalOpen }
            onClose={ handleCloseDetailsModal }
            order={ selectedOrder }
            orderDishes={ getOrderDishes(orderDishesData, selectedOrder._id) }
            dishes={ dishesData?.findAllDishes || [] }
            onRefresh={ handleRefresh }
          />
        )
      }

      <CreateOrderModal
        open={ isCreateModalOpen }
        onClose={ handleCloseCreateModal }
        dishes={ dishesData?.findAllDishes || [] }
        tables={ tablesData?.findAllTables || [] }
        staff={ staffData?.findAllStaff || [] }
        onSuccess={ handleRefresh }
      />

      {
        selectedOrder && (
          <EditOrderModal
            open={ isEditModalOpen }
            onClose={ handleCloseEditModal }
            order={ selectedOrder }
            tables={ tablesData?.findAllTables || [] }
            staff={ staffData?.findAllStaff || [] }
            onSuccess={ handleRefresh }
          />
        )
      }

      {
        orderToDelete && (
          <DeleteConfirmDialog
            open={ isDeleteDialogOpen }
            onClose={ handleCloseDeleteDialog }
            order={ orderToDelete }
            onSuccess={ handleRefresh }
          />
        )
      }
    </Box>
  );
};

export default OrderService;
