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
} from '@mui/material';
import { OrderPaymentMethod } from '../../../generated/zesty.types.ts';
import useCreateOrderModal from './CreateOrderModal.hook.ts';
import { CreateOrderModalProps } from './CreateOrderModal.types.ts';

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

  return (
    <>
      <Dialog open={ open } onClose={ handleClose } maxWidth="md" fullWidth>
        <DialogTitle>
          <Box className="flex justify-between items-center">
            <Typography variant="h5">Create New Order</Typography>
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
            <FormControl fullWidth required>
              <InputLabel>Table</InputLabel>
              <Select
                value={ selectedTable }
                label="Table"
                onChange={ (event: SelectChangeEvent) => setSelectedTable(event.target.value) }
              >
                {
                  tables
                    .filter((table) => table.status !== 'OUT_OF_SERVICE')
                    .map((table) => (
                      <MenuItem key={ table._id } value={ table._id }>
                        { table.name } (Table { table.number }) - { table.section }
                      </MenuItem>
                    ))
                }
              </Select>
            </FormControl>

            <FormControl fullWidth required>
              <InputLabel>Waiter</InputLabel>
              <Select
                value={ selectedStaff }
                label="Waiter"
                onChange={ (event: SelectChangeEvent) => setSelectedStaff(event.target.value) }
              >
                {
                  staff
                    .filter((staffMember) => staffMember.position === 'WAITER' && staffMember.status === 'ACTIVE')
                    .map((staffMember) => (
                      <MenuItem key={ staffMember._id } value={ staffMember._id }>
                        { staffMember.firstName } { staffMember.lastName }
                      </MenuItem>
                    ))
                }
              </Select>
            </FormControl>
          </Box>

          <FormControl fullWidth className="mb-6">
            <InputLabel>Payment Method</InputLabel>
            <Select
              value={ paymentMethod }
              label="Payment Method"
              onChange={ (event: SelectChangeEvent) => setPaymentMethod(event.target.value as OrderPaymentMethod) }
            >
              <MenuItem value={ OrderPaymentMethod.CARD }>Card</MenuItem>
              <MenuItem value={ OrderPaymentMethod.CASH }>Cash</MenuItem>
              <MenuItem value={ OrderPaymentMethod.MIXED }>Mixed</MenuItem>
            </Select>
          </FormControl>

          <Typography variant="h6" className="mb-3 font-semibold">
            Add Dishes
          </Typography>
          <Box className="flex gap-2 mb-4">
            <FormControl fullWidth>
              <InputLabel>Select Dish</InputLabel>
              <Select
                value={ currentDish }
                label="Select Dish"
                onChange={ (event: SelectChangeEvent) => setCurrentDish(event.target.value) }
              >
                {
                  availableDishes.map((dish) => (
                    <MenuItem key={ dish._id } value={ dish._id }>
                      { dish.title } - ${ dish.price.toFixed(2) }
                    </MenuItem>
                  ))
                }
              </Select>
            </FormControl>
            <Button
              variant="contained"
              startIcon={ <AddIcon /> }
              onClick={ handleAddDish }
              disabled={ !currentDish }
              className="whitespace-nowrap"
            >
              Add
            </Button>
          </Box>

          {
            selectedDishes.length > 0 && (
              <Box className="border rounded-lg p-4">
                <Typography variant="subtitle2" className="mb-3 font-semibold">
                Selected Dishes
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
                            label={ `$${selectedDish.dish.price.toFixed(2)}` }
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
                            className="w-16 text-right font-semibold"
                          >
                        ${ (selectedDish.dish.price * selectedDish.quantity).toFixed(2) }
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
                  Total:
                  </Typography>
                  <Typography
                    variant="h5"
                    color="success.main"
                    className="font-bold"
                  >
                  ${ calculateTotalPrice().toFixed(2) }
                  </Typography>
                </Box>
              </Box>
            )
          }
        </DialogContent>

        <DialogActions className="px-6 py-4">
          <Button onClick={ handleClose } variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={ handleSubmit }
            variant="contained"
            disabled={ createOrderLoading || selectedDishes.length === 0 }
          >
            { createOrderLoading ? 'Creating...' : 'Create Order' }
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
