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
  Autocomplete,
  TextField,
} from '@mui/material';
import { OrderPaymentMethod, OrderStatus, Staff, Table } from '../../../generated/zesty.types.ts';
import useEditOrderModal from './EditOrderModal.hook.ts';
import { EditOrderModalProps } from './EditOrderModal.types.ts';

const TABLE_SECTION_LABELS: Record<string, string> = {
  MAIN_HALL: 'Головний зал',
  TERRACE: 'Тераса',
  VIP: 'VIP',
  BAR: 'Бар',
};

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

  const availableWaiters = staff.filter((s) => s.position === 'WAITER');
  const selectedTableObj = tables.find((t) => t._id === selectedTable) || null;
  const selectedStaffObj = availableWaiters.find((s) => s._id === selectedStaff) || null;

  const getTableLabel = (table: Table) => {
    const sectionLabel = TABLE_SECTION_LABELS[table.section] || table.section;
    return `${table.name} – ${sectionLabel}`;
  };

  const getStaffLabel = (s: Staff) => `${s.firstName} ${s.lastName}`;

  return (
    <>
      <Dialog open={ open } onClose={ handleClose } maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box className="flex justify-between items-center">
            <Typography variant="h5">Редагувати замовлення #{ order._id.slice(-6) }</Typography>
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
            <Autocomplete
              options={ tables }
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
              options={ availableWaiters }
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

            <FormControl fullWidth required>
              <InputLabel>Статус</InputLabel>
              <Select
                value={ status }
                label="Статус"
                onChange={ (e: SelectChangeEvent) => setStatus(e.target.value as OrderStatus) }
              >
                <MenuItem value={ OrderStatus.OPEN }>Відкрито</MenuItem>
                <MenuItem value={ OrderStatus.IN_PROGRESS }>В процесі</MenuItem>
                <MenuItem value={ OrderStatus.COMPLETED }>Завершено</MenuItem>
                <MenuItem value={ OrderStatus.CANCELLED }>Скасовано</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth required>
              <InputLabel>Спосіб оплати</InputLabel>
              <Select
                value={ paymentMethod }
                label="Спосіб оплати"
                onChange={ (e: SelectChangeEvent) => setPaymentMethod(e.target.value as OrderPaymentMethod) }
              >
                <MenuItem value={ OrderPaymentMethod.CARD }>Картка</MenuItem>
                <MenuItem value={ OrderPaymentMethod.CASH }>Готівка</MenuItem>
                <MenuItem value={ OrderPaymentMethod.MIXED }>Змішаний</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>

        <DialogActions className="px-6 py-4">
          <Button onClick={ handleClose } variant="outlined">
            Скасувати
          </Button>
          <Button
            onClick={ handleSubmit }
            variant="contained"
            disabled={ updateOrderLoading }
          >
            { updateOrderLoading ? 'Оновлення...' : 'Оновити замовлення' }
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
