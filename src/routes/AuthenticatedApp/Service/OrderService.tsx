import { Add as AddIcon, Sort as SortIcon, Refresh as RefreshIcon } from '@mui/icons-material';
import SearchIcon from '@mui/icons-material/Search';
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
  Paper,
  InputAdornment,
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
      <Box
        sx={
          {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '60vh',
          }
        }
      >
        <CircularProgress size={ 48 } sx={ { color: '#16a34a' } } />
      </Box>
    );
  }

  if (ordersError) {
    return (
      <Box sx={ { p: 4 } }>
        <Alert severity="error" sx={ { borderRadius: 2 } }>
          Помилка завантаження замовлень: { ordersError.message }
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={ { p: 4, bgcolor: '#f8fafc', minHeight: '100vh' } }>
      <Box sx={ { mb: 4 } }>
        <Typography
          variant="h4"
          component="h1"
          sx={
            {
              fontWeight: 700,
              color: '#1e293b',
              letterSpacing: '-0.02em',
              mb: 0.5,
            }
          }
        >
          Обслуговування
        </Typography>
        <Typography variant="body2" sx={ { color: '#64748b' } }>
          Керуйте замовленнями ресторану та відстежуйте їх статус
        </Typography>
      </Box>

      <Paper
        sx={
          {
            p: 2.5,
            mb: 3,
            borderRadius: 3,
            border: '1px solid #e2e8f0',
            boxShadow: 'none',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 2,
            alignItems: 'center',
          }
        }
      >
        <TextField
          placeholder="Пошук за столом або офіціантом..."
          size="small"
          value={ searchTerm }
          onChange={ (e) => setSearchTerm(e.target.value) }
          sx={
            {
              minWidth: 280,
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#f8fafc',
                '&:hover': { backgroundColor: '#f1f5f9' },
                '&.Mui-focused': { backgroundColor: '#ffffff' },
              },
            }
          }
          slotProps={
            {
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={ { color: '#94a3b8' } } />
                  </InputAdornment>
                ),
              },
            }
          }
        />

        <FormControl size="small" sx={ { minWidth: 160 } }>
          <InputLabel>Статус</InputLabel>
          <Select
            value={ statusFilter }
            label="Статус"
            onChange={ (e) => handleStatusFilterChange(e) }
            sx={
              {
                backgroundColor: '#f8fafc',
                '&:hover': { backgroundColor: '#f1f5f9' },
                '&.Mui-focused': { backgroundColor: '#ffffff' },
              }
            }
          >
            <MenuItem value="ALL">Всі статуси</MenuItem>
            <MenuItem value={ OrderStatus.OPEN }>Відкрито</MenuItem>
            <MenuItem value={ OrderStatus.IN_PROGRESS }>В процесі</MenuItem>
          </Select>
        </FormControl>

        <Tooltip title={ `Сортування: ${sortOrder === 'asc' ? 'Старі спочатку' : 'Нові спочатку'}` }>
          <IconButton
            onClick={ toggleSortOrder }
            sx={
              {
                color: '#64748b',
                backgroundColor: '#f8fafc',
                '&:hover': { backgroundColor: '#f1f5f9' },
              }
            }
          >
            <SortIcon />
          </IconButton>
        </Tooltip>

        <Box sx={ { flexGrow: 1 } } />

        <Tooltip title="Оновити">
          <IconButton
            onClick={ handleRefresh }
            sx={
              {
                color: '#16a34a',
                backgroundColor: '#f0fdf4',
                '&:hover': { backgroundColor: '#dcfce7' },
              }
            }
          >
            <RefreshIcon />
          </IconButton>
        </Tooltip>

        <Button
          variant="contained"
          startIcon={ <AddIcon /> }
          onClick={ handleCreateOrder }
          sx={
            {
              background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
              boxShadow: '0 4px 14px 0 rgb(22 163 74 / 0.3)',
              px: 3,
              '&:hover': {
                background: 'linear-gradient(135deg, #15803d 0%, #16a34a 100%)',
              },
            }
          }
        >
          Нове замовлення
        </Button>
      </Paper>

      {
        filteredAndSortedOrders.length === 0 ? (
          <Paper
            sx={
              {
                p: 6,
                borderRadius: 3,
                border: '1px solid #e2e8f0',
                boxShadow: 'none',
                textAlign: 'center',
              }
            }
          >
            <Typography variant="h6" sx={ { color: '#64748b', fontWeight: 500 } }>
              Замовлень не знайдено
            </Typography>
            <Typography variant="body2" sx={ { color: '#94a3b8', mt: 1 } }>
              {
                statusFilter !== 'ALL' || searchTerm
                  ? 'Спробуйте змінити параметри фільтрації'
                  : 'Створіть нове замовлення для початку'
              }
            </Typography>
          </Paper>
        ) : (
          <>
            <Box
              sx={
                {
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: '1fr',
                    md: 'repeat(2, 1fr)',
                    lg: 'repeat(3, 1fr)',
                  },
                  gap: 3,
                }
              }
            >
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
                <Box
                  sx={
                    {
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      mt: 4,
                      gap: 3,
                    }
                  }
                >
                  <Typography variant="body2" sx={ { color: '#64748b' } }>
                    Показано { filteredAndSortedOrders.length } з { ordersMeta.total } замовлень
                  </Typography>
                  <Pagination
                    count={ ordersMeta.totalPages }
                    page={ ordersMeta.page }
                    onChange={ (_, newPage) => setPage(newPage) }
                    color="primary"
                    shape="rounded"
                    sx={
                      {
                        '& .Mui-selected': {
                          backgroundColor: '#16a34a !important',
                        },
                      }
                    }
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
        orders={ ordersData?.findAllOrders || [] }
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
