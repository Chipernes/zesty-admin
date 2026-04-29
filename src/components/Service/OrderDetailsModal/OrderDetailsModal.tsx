import { Close as CloseIcon, Add as AddIcon } from '@mui/icons-material';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  MenuItem,
  Select,
  SelectChangeEvent,
  Alert,
  Snackbar,
  TextField,
  Autocomplete,
} from '@mui/material';
import { Dish, OrderDishStatus } from '../../../generated/zesty.types.ts';
import useOrderDetailsModal from './OrderDetailsModal.hook.ts';
import { OrderDetailsModalProps } from './OrderDetailsModal.types.ts';
import { getStatusColor, getDishStatusColor, formatDate } from './OrderDetailsModal.utils.ts';

const TABLE_SECTION_LABELS: Record<string, string> = {
  MAIN_HALL: 'Головний зал',
  TERRACE: 'Тераса',
  VIP: 'VIP',
  BAR: 'Бар',
};

const ORDER_STATUS_LABELS: Record<string, string> = {
  OPEN: 'Відкрито',
  IN_PROGRESS: 'В процесі',
  COMPLETED: 'Завершено',
  CANCELLED: 'Скасовано',
};

const DISH_STATUS_LABELS: Record<string, string> = {
  PENDING: 'Очікує',
  COOKING: 'Готується',
  READY: 'Готово',
  SERVED: 'Подано',
  CANCELLED: 'Скасовано',
};

const PAYMENT_METHOD_LABELS: Record<string, string> = {
  CARD: 'Картка',
  CASH: 'Готівка',
  MIXED: 'Змішаний',
};

const OrderDetailsModal = ({ open, onClose, order, orderDishes, dishes, onRefresh }: OrderDetailsModalProps) => {
  const {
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
  } = useOrderDetailsModal(onRefresh, order, dishes);

  const sectionLabel = TABLE_SECTION_LABELS[order.table.section] || order.table.section;
  const statusLabel = ORDER_STATUS_LABELS[order.status] || order.status;
  const paymentLabel = PAYMENT_METHOD_LABELS[order.paymentMethod] || order.paymentMethod;

  const selectedDishObj = availableDishes.find((d) => d._id === selectedDish) || null;

  return (
    <>
      <Dialog open={ open } onClose={ onClose } maxWidth="md" fullWidth>
        <DialogTitle>
          <Box className="flex justify-between items-center">
            <Box>
              <Typography variant="h5" component="span">
                Замовлення #{ order._id.slice(-6) }
              </Typography>
              <Chip
                label={ statusLabel }
                color={ getStatusColor(order.status) }
                size="small"
                className="ml-3"
              />
            </Box>
            <IconButton onClick={ onClose } size="small">
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent dividers>
          <Box className="mb-6">
            <Typography variant="h6" className="mb-3 font-semibold">
              Інформація про замовлення
            </Typography>
            <Box className="grid grid-cols-2 gap-4">
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Стіл
                </Typography>
                <Typography variant="body1">
                  { order.table.name }
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Секція
                </Typography>
                <Typography variant="body1">{ sectionLabel }</Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Офіціант
                </Typography>
                <Typography variant="body1">
                  { order.staff.firstName } { order.staff.lastName }
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Спосіб оплати
                </Typography>
                <Typography variant="body1">{ paymentLabel }</Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Створено
                </Typography>
                <Typography variant="body1">{ formatDate(order.created) }</Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Загальна сума
                </Typography>
                <Typography variant="h6" color="success.main" className="font-bold">
                  { order.totalPrice.toFixed(2) } ₴
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box>
            <Box className="flex justify-between items-center mb-3">
              <Typography variant="h6" className="font-semibold">
                Страви ({ orderDishes.length })
              </Typography>
              {
                !isAddingDish && order.status !== 'COMPLETED' && order.status !== 'CANCELLED' && (
                  <Button
                    variant="outlined"
                    startIcon={ <AddIcon /> }
                    onClick={ handleOpenAddDish }
                    size="small"
                  >
                    Додати страву
                  </Button>
                )
              }
            </Box>

            {
              isAddingDish && (
                <Box className="bg-gray-50 p-4 rounded-lg mb-4">
                  <Typography variant="subtitle1" className="mb-3 font-semibold">
                    Додати нову страву
                  </Typography>
                  {
                    error && (
                      <Alert severity="error" className="mb-3" onClose={ () => setError('') }>
                        { error }
                      </Alert>
                    )
                  }
                  <Box className="flex gap-3 items-end">
                    <Autocomplete
                      className="flex-grow"
                      options={ availableDishes }
                      getOptionLabel={ (dish: Dish) => dish.title }
                      value={ selectedDishObj }
                      onChange={ (_, newValue) => setSelectedDish(newValue?._id || '') }
                      renderInput={
                        (params) => (
                          <TextField { ...params } label="Оберіть страву" size="small" />
                        )
                      }
                      isOptionEqualToValue={ (option, value) => option._id === value._id }
                    />
                    <TextField
                      label="Кількість"
                      type="number"
                      value={ quantity }
                      onChange={ (e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1)) }
                      size="small"
                      className="w-24"
                      inputProps={ { min: 1 } }
                    />
                    <Button
                      variant="contained"
                      onClick={ handleAddDish }
                      disabled={ !selectedDish }
                    >
                      Додати
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={ handleCancelAddDish }
                    >
                      Скасувати
                    </Button>
                  </Box>
                </Box>
              )
            }

            {
              orderDishes.length === 0 ? (
                <Alert severity="info">До цього замовлення ще не додано жодної страви.</Alert>
              ) : (
                <TableContainer component={ Paper } variant="outlined">
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Страва</TableCell>
                        <TableCell align="center">Кількість</TableCell>
                        <TableCell align="right">Ціна</TableCell>
                        <TableCell align="center">Статус</TableCell>
                        <TableCell align="center">Дії</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {
                        orderDishes.map((orderDish) => (
                          <TableRow key={ orderDish._id }>
                            <TableCell>
                              <Typography variant="body2" className="font-medium">
                                { orderDish.dish.title }
                              </Typography>
                            </TableCell>
                            <TableCell align="center">
                              <Typography variant="body2">{ orderDish.quantity }</Typography>
                            </TableCell>
                            <TableCell align="right">
                              <Typography variant="body2">
                                { (orderDish.price * orderDish.quantity).toFixed(2) } ₴
                              </Typography>
                            </TableCell>
                            <TableCell align="center">
                              <Chip
                                label={ DISH_STATUS_LABELS[orderDish.status] || orderDish.status }
                                color={ getDishStatusColor(orderDish.status) }
                                size="small"
                              />
                            </TableCell>
                            <TableCell align="center">
                              <Select
                                size="small"
                                value={ orderDish.status }
                                onChange={
                                  (e: SelectChangeEvent) => handleStatusChange(
                                    orderDish._id,
                                    e.target.value as OrderDishStatus,
                                  )
                                }
                                variant="standard"
                              >
                                <MenuItem value={ OrderDishStatus.PENDING }>Очікує</MenuItem>
                                <MenuItem value={ OrderDishStatus.COOKING }>Готується</MenuItem>
                                <MenuItem value={ OrderDishStatus.READY }>Готово</MenuItem>
                                <MenuItem value={ OrderDishStatus.SERVED }>Подано</MenuItem>
                                <MenuItem value={ OrderDishStatus.CANCELLED }>Скасовано</MenuItem>
                              </Select>
                            </TableCell>
                          </TableRow>
                        ))
                      }
                    </TableBody>
                  </Table>
                </TableContainer>
              )
            }
          </Box>
        </DialogContent>

        <DialogActions className="px-6 py-4">
          <Button onClick={ onClose } variant="contained">
            Закрити
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={ snackbarOpen }
        autoHideDuration={ 3000 }
        onClose={ () => setSnackbarOpen(false) }
        message={ snackbarMessage }
      />
    </>
  );
};

export default OrderDetailsModal;
