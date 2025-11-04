import { Close as CloseIcon } from '@mui/icons-material';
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
  SelectChangeEvent,
} from '@mui/material';
import { OrderPaymentMethod, OrderStatus } from '../../../generated/zesty.types.ts';
import useEditOrderModal from './EditOrderModal.hook.ts';
import { EditOrderModalProps } from './EditOrderModal.types.ts';

const EditOrderModal = ({ open, onClose, order, tables, staff, onSuccess }: EditOrderModalProps) => {
  const {
    selectedTable,
    setSelectedTable,
    selectedStaff,
    setSelectedStaff,
    status,
    setStatus,
    paymentMethod,
    setPaymentMethod,
    handleSubmit,
    handleClose,
    updateOrderLoading,
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
    error,
    setError,
  } = useEditOrderModal(order, onSuccess, onClose);

  return (
    <>
      <Dialog open={ open } onClose={ handleClose } maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box className="flex justify-between items-center">
            <Typography variant="h5">Edit Order #{ order._id.slice(-6) }</Typography>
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

          <Box className="space-y-4">
            <FormControl fullWidth required>
              <InputLabel>Table</InputLabel>
              <Select
                value={ selectedTable }
                label="Table"
                onChange={ (e: SelectChangeEvent) => setSelectedTable(e.target.value) }
              >
                {
                  tables.map((table) => (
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
                onChange={ (e: SelectChangeEvent) => setSelectedStaff(e.target.value) }
              >
                {
                  staff
                    .filter((s) => s.position === 'WAITER')
                    .map((staffMember) => (
                      <MenuItem key={ staffMember._id } value={ staffMember._id }>
                        { staffMember.firstName } { staffMember.lastName }
                      </MenuItem>
                    ))
                }
              </Select>
            </FormControl>

            <FormControl fullWidth required>
              <InputLabel>Status</InputLabel>
              <Select
                value={ status }
                label="Status"
                onChange={ (e: SelectChangeEvent) => setStatus(e.target.value as OrderStatus) }
              >
                <MenuItem value={ OrderStatus.OPEN }>Open</MenuItem>
                <MenuItem value={ OrderStatus.IN_PROGRESS }>In Progress</MenuItem>
                <MenuItem value={ OrderStatus.COMPLETED }>Completed</MenuItem>
                <MenuItem value={ OrderStatus.CANCELLED }>Cancelled</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth required>
              <InputLabel>Payment Method</InputLabel>
              <Select
                value={ paymentMethod }
                label="Payment Method"
                onChange={ (e: SelectChangeEvent) => setPaymentMethod(e.target.value as OrderPaymentMethod) }
              >
                <MenuItem value={ OrderPaymentMethod.CARD }>Card</MenuItem>
                <MenuItem value={ OrderPaymentMethod.CASH }>Cash</MenuItem>
                <MenuItem value={ OrderPaymentMethod.MIXED }>Mixed</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>

        <DialogActions className="px-6 py-4">
          <Button onClick={ handleClose } variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={ handleSubmit }
            variant="contained"
            disabled={ updateOrderLoading }
          >
            { updateOrderLoading ? 'Updating...' : 'Update Order' }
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

export default EditOrderModal;
