import {
  Close as CloseIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  LocalBar as BarIcon,
} from '@mui/icons-material';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  IconButton,
  Alert,
  Snackbar,
  Chip,
  Autocomplete,
  TextField,
  CircularProgress,
} from '@mui/material';
import { Dish, Staff, Table } from '../../../generated/zesty.types.ts';
import useQuickBarOrderModal from './QuickBarOrderModal.hook.ts';
import { QuickBarOrderModalProps } from './QuickBarOrderModal.types.ts';

const QuickBarOrderModal = ({ open, onClose, onSuccess }: QuickBarOrderModalProps) => {
  const {
    handleClose,
    error,
    setError,
    selectedTable,
    setSelectedTable,
    selectedStaff,
    setSelectedStaff,
    currentDrink,
    setCurrentDrink,
    drinks,
    barTables,
    bartenders,
    handleAddDrink,
    selectedDrinks,
    handleQuantityChange,
    calculateTotalPrice,
    handleSubmit,
    handleRemoveDrink,
    createOrderLoading,
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
    loading,
  } = useQuickBarOrderModal(onSuccess, onClose);

  const selectedTableObj = barTables.find((t) => t._id === selectedTable) || null;
  const selectedStaffObj = bartenders.find((s) => s._id === selectedStaff) || null;
  const selectedDrinkObj = drinks.find((d) => d._id === currentDrink) || null;

  const getTableLabel = (table: Table) => table.name;
  const getStaffLabel = (s: Staff) => `${s.firstName} ${s.lastName}`;
  const getDrinkLabel = (dish: Dish) => `${dish.title} — ${dish.price.toFixed(0)} ₴`;

  if (loading) {
    return (
      <Dialog open={ open } onClose={ handleClose } maxWidth="sm" fullWidth>
        <DialogContent>
          <Box sx={ { display: 'flex', justifyContent: 'center', py: 4 } }>
            <CircularProgress sx={ { color: '#8b5cf6' } } />
          </Box>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <>
      <Dialog
        open={ open }
        onClose={ handleClose }
        maxWidth="sm"
        fullWidth
        PaperProps={
          {
            sx: {
              borderRadius: 3,
              boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)',
            },
          }
        }
      >
        <DialogTitle
          sx={
            {
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid #e2e8f0',
              pb: 2,
            }
          }
        >
          <Box sx={ { display: 'flex', alignItems: 'center', gap: 1.5 } }>
            <Box
              sx={
                {
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }
              }
            >
              <BarIcon sx={ { color: '#fff', fontSize: 22 } } />
            </Box>
            <Typography variant="h6" sx={ { fontWeight: 600 } }>
              Нове замовлення
            </Typography>
          </Box>
          <IconButton onClick={ handleClose } size="small" sx={ { color: '#94a3b8' } }>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={ { pt: 3 } }>
          {
            error && (
              <Alert severity="error" sx={ { mb: 3, borderRadius: 2 } } onClose={ () => setError('') }>
                { error }
              </Alert>
            )
          }

          <Box sx={ { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 3 } }>
            <Autocomplete
              options={ barTables }
              getOptionLabel={ getTableLabel }
              value={ selectedTableObj }
              onChange={ (_, newValue) => setSelectedTable(newValue?._id || '') }
              renderInput={
                (params) => (
                  <TextField
                    { ...params }
                    label="Столик"
                    required
                    size="small"
                  />
                )
              }
              isOptionEqualToValue={ (option, value) => option._id === value._id }
              noOptionsText="Немає столиків секції Бар"
            />

            <Autocomplete
              options={ bartenders }
              getOptionLabel={ getStaffLabel }
              value={ selectedStaffObj }
              onChange={ (_, newValue) => setSelectedStaff(newValue?._id || '') }
              renderInput={
                (params) => (
                  <TextField
                    { ...params }
                    label="Бармен"
                    required
                    size="small"
                  />
                )
              }
              isOptionEqualToValue={ (option, value) => option._id === value._id }
              noOptionsText="Немає активних барменів"
            />
          </Box>

          <Typography variant="subtitle2" sx={ { fontWeight: 600, mb: 1.5, color: '#475569' } }>
            Додати напої
          </Typography>
          <Box sx={ { display: 'flex', gap: 1.5, mb: 3 } }>
            <Autocomplete
              fullWidth
              options={ drinks }
              getOptionLabel={ getDrinkLabel }
              value={ selectedDrinkObj }
              onChange={ (_, newValue) => setCurrentDrink(newValue?._id || '') }
              renderInput={
                (params) => (
                  <TextField
                    { ...params }
                    label="Оберіть напій"
                    size="small"
                  />
                )
              }
              isOptionEqualToValue={ (option, value) => option._id === value._id }
              noOptionsText="Немає доступних напоїв"
            />
            <Button
              variant="contained"
              startIcon={ <AddIcon /> }
              onClick={ handleAddDrink }
              disabled={ !currentDrink }
              sx={
                {
                  whiteSpace: 'nowrap',
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%)',
                  },
                  '&:disabled': {
                    background: '#e2e8f0',
                  },
                }
              }
            >
              Додати
            </Button>
          </Box>

          {
            selectedDrinks.length > 0 && (
              <Box
                sx={
                  {
                    border: '1px solid #e2e8f0',
                    borderRadius: 2,
                    p: 2,
                    backgroundColor: '#f8fafc',
                  }
                }
              >
                <Typography variant="subtitle2" sx={ { fontWeight: 600, mb: 2, color: '#475569' } }>
                  Обрані напої
                </Typography>
                <Box sx={ { display: 'flex', flexDirection: 'column', gap: 1.5 } }>
                  {
                    selectedDrinks.map((selectedDrink) => (
                      <Box
                        key={ selectedDrink.dishId }
                        sx={
                          {
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            p: 1.5,
                            backgroundColor: '#fff',
                            borderRadius: 1.5,
                            border: '1px solid #e2e8f0',
                          }
                        }
                      >
                        <Box sx={ { display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1 } }>
                          <Typography variant="body2" sx={ { fontWeight: 500 } }>
                            { selectedDrink.dish.title }
                          </Typography>
                          <Chip
                            label={ `${selectedDrink.dish.price.toFixed(0)} ₴` }
                            size="small"
                            sx={ { backgroundColor: '#f0fdf4', color: '#16a34a' } }
                          />
                        </Box>
                        <Box sx={ { display: 'flex', alignItems: 'center', gap: 1 } }>
                          <IconButton
                            size="small"
                            onClick={ () => handleQuantityChange(selectedDrink.dishId, -1) }
                            sx={ { border: '1px solid #e2e8f0' } }
                          >
                            <RemoveIcon fontSize="small" />
                          </IconButton>
                          <Typography
                            variant="body2"
                            sx={ { width: 24, textAlign: 'center', fontWeight: 600 } }
                          >
                            { selectedDrink.quantity }
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={ () => handleQuantityChange(selectedDrink.dishId, 1) }
                            sx={ { border: '1px solid #e2e8f0' } }
                          >
                            <AddIcon fontSize="small" />
                          </IconButton>
                          <Typography
                            variant="body2"
                            sx={ { width: 60, textAlign: 'right', fontWeight: 600 } }
                          >
                            { (selectedDrink.dish.price * selectedDrink.quantity).toFixed(0) } ₴
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={ () => handleRemoveDrink(selectedDrink.dishId) }
                            sx={ { color: '#ef4444' } }
                          >
                            <CloseIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </Box>
                    ))
                  }
                </Box>
                <Box
                  sx={
                    {
                      mt: 2,
                      pt: 2,
                      borderTop: '1px solid #e2e8f0',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }
                  }
                >
                  <Typography variant="subtitle1" sx={ { fontWeight: 600 } }>
                    Загалом:
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={ { fontWeight: 700, color: '#8b5cf6' } }
                  >
                    { calculateTotalPrice().toFixed(0) } ₴
                  </Typography>
                </Box>
              </Box>
            )
          }
        </DialogContent>

        <DialogActions sx={ { p: 3, pt: 2, borderTop: '1px solid #e2e8f0' } }>
          <Button
            onClick={ handleClose }
            sx={ { color: '#64748b', fontWeight: 500 } }
          >
            Скасувати
          </Button>
          <Button
            onClick={ handleSubmit }
            variant="contained"
            disabled={ createOrderLoading || selectedDrinks.length === 0 }
            sx={
              {
                px: 3,
                background: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%)',
                },
                '&:disabled': {
                  background: '#e2e8f0',
                },
              }
            }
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
        anchorOrigin={ { vertical: 'bottom', horizontal: 'center' } }
        ContentProps={
          {
            sx: {
              borderRadius: 2,
              backgroundColor: '#1e293b',
            },
          }
        }
      />
    </>
  );
};

export default QuickBarOrderModal;
