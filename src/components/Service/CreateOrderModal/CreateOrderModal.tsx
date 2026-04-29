import {
  Close as CloseIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
} from '@mui/icons-material';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  IconButton,
  Alert,
  Snackbar,
  Chip,
  SelectChangeEvent,
  Autocomplete,
  TextField,
} from '@mui/material';
import { Dish, OrderPaymentMethod, Staff, Table } from '../../../generated/zesty.types.ts';
import useCreateOrderModal from './CreateOrderModal.hook.ts';
import { CreateOrderModalProps } from './CreateOrderModal.types.ts';

const TABLE_SECTION_LABELS: Record<string, string> = {
  MAIN_HALL: 'Головний зал',
  TERRACE: 'Тераса',
  VIP: 'VIP',
  BAR: 'Бар',
};

const CreateOrderModal = ({ open, onClose, dishes, tables, staff, onSuccess }: CreateOrderModalProps) => {
  const {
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
  } = useCreateOrderModal(dishes, onSuccess, onClose);

  const availableTables = tables.filter((table) => table.status !== 'OUT_OF_SERVICE');
  const availableStaff = staff.filter(
    (s) => s.position === 'WAITER' && s.status === 'ACTIVE',
  );

  const selectedTableObj = availableTables.find((t) => t._id === selectedTable) || null;
  const selectedStaffObj = availableStaff.find((s) => s._id === selectedStaff) || null;
  const selectedDishObj = availableDishes.find((d) => d._id === currentDish) || null;

  const getTableLabel = (table: Table) => {
    const sectionLabel = TABLE_SECTION_LABELS[table.section] || table.section;
    return `${table.name} — ${sectionLabel}`;
  };

  const getStaffLabel = (s: Staff) => `${s.firstName} ${s.lastName}`;

  return (
    <>
      <Dialog open={ open } onClose={ handleClose } maxWidth="md" fullWidth>
        <DialogTitle>
          <Box className="flex justify-between items-center">
            <Typography variant="h5">Нове замовлення</Typography>
            <IconButton onClick={ handleClose } size="small">
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent dividers>
          {
            error && (
              <Alert severity="error" className="mb-4" onClose={ () => setError('') }>
                { error }
              </Alert>
            )
          }

          <Box className="grid grid-cols-2 gap-4 mb-6">
            <Autocomplete
              options={ availableTables }
              getOptionLabel={ getTableLabel }
              value={ selectedTableObj }
              onChange={ (_, newValue) => setSelectedTable(newValue?._id || '') }
              renderInput={
                (params) => (
                  <TextField { ...params } label="Стіл" required />
                )
              }
              isOptionEqualToValue={ (option, value) => option._id === value._id }
            />

            <Autocomplete
              options={ availableStaff }
              getOptionLabel={ getStaffLabel }
              value={ selectedStaffObj }
              onChange={ (_, newValue) => setSelectedStaff(newValue?._id || '') }
              renderInput={
                (params) => (
                  <TextField { ...params } label="Офіціант" required />
                )
              }
              isOptionEqualToValue={ (option, value) => option._id === value._id }
            />
          </Box>

          <FormControl fullWidth className="mb-6">
            <InputLabel>Спосіб оплати</InputLabel>
            <Select
              value={ paymentMethod }
              label="Спосіб оплати"
              onChange={ (event: SelectChangeEvent) => setPaymentMethod(event.target.value as OrderPaymentMethod) }
            >
              <MenuItem value={ OrderPaymentMethod.CARD }>Картка</MenuItem>
              <MenuItem value={ OrderPaymentMethod.CASH }>Готівка</MenuItem>
              <MenuItem value={ OrderPaymentMethod.MIXED }>Змішаний</MenuItem>
            </Select>
          </FormControl>

          <Typography variant="h6" className="mb-3 font-semibold">
            Додати страви
          </Typography>
          <Box className="flex gap-2 mb-4">
            <Autocomplete
              fullWidth
              options={ availableDishes }
              getOptionLabel={ (dish: Dish) => dish.title }
              value={ selectedDishObj }
              onChange={ (_, newValue) => setCurrentDish(newValue?._id || '') }
              renderInput={
                (params) => (
                  <TextField { ...params } label="Оберіть страву" />
                )
              }
              isOptionEqualToValue={ (option, value) => option._id === value._id }
            />
            <Button
              variant="contained"
              startIcon={ <AddIcon /> }
              onClick={ handleAddDish }
              disabled={ !currentDish }
              className="whitespace-nowrap"
            >
              Додати
            </Button>
          </Box>

          {
            selectedDishes.length > 0 && (
              <Box className="border rounded-lg p-4">
                <Typography variant="subtitle2" className="mb-3 font-semibold">
                  Обрані страви
                </Typography>
                <Box className="space-y-2">
                  {
                    selectedDishes.map((selectedDish) => (
                      <Box
                        key={ selectedDish.dishId }
                        className="flex items-center justify-between p-2 bg-gray-50 rounded"
                      >
                        <Box className="flex items-center gap-2 flex-grow">
                          <Typography variant="body2" className="font-medium">
                            { selectedDish.dish.title }
                          </Typography>
                          <Chip
                            label={ `${selectedDish.dish.price.toFixed(2)} ₴` }
                            size="small"
                          />
                        </Box>
                        <Box className="flex items-center gap-2">
                          <IconButton
                            size="small"
                            onClick={ () => handleQuantityChange(selectedDish.dishId, -1) }
                          >
                            <RemoveIcon fontSize="small" />
                          </IconButton>
                          <Typography
                            variant="body2"
                            className="w-8 text-center font-semibold"
                          >
                            { selectedDish.quantity }
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={ () => handleQuantityChange(selectedDish.dishId, 1) }
                          >
                            <AddIcon fontSize="small" />
                          </IconButton>
                          <Typography
                            variant="body2"
                            className="w-20 text-right font-semibold"
                          >
                            { (selectedDish.dish.price * selectedDish.quantity).toFixed(2) } ₴
                          </Typography>
                          <IconButton
                            size="small"
                            color="error"
                            onClick={ () => handleRemoveDish(selectedDish.dishId) }
                          >
                            <CloseIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </Box>
                    ))
                  }
                </Box>
                <Box className="mt-4 pt-4 border-t flex justify-between items-center">
                  <Typography variant="h6" className="font-bold">
                    Загалом:
                  </Typography>
                  <Typography
                    variant="h5"
                    color="success.main"
                    className="font-bold"
                  >
                    { calculateTotalPrice().toFixed(2) } ₴
                  </Typography>
                </Box>
              </Box>
            )
          }
        </DialogContent>

        <DialogActions className="px-6 py-4">
          <Button onClick={ handleClose } variant="outlined">
            Скасувати
          </Button>
          <Button
            onClick={ handleSubmit }
            variant="contained"
            disabled={ createOrderLoading || selectedDishes.length === 0 }
          >
            { createOrderLoading ? 'Створення...' : 'Створити замовлення' }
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

export default CreateOrderModal;
