import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  SelectChangeEvent,
} from '@mui/material';
import { useState } from 'react';
import BarFilterBar from '../../../components/Bar/BarFilterBar.tsx';
import BarKanbanColumn from '../../../components/Bar/BarKanbanColumn.tsx';
import QuickBarOrderModal from '../../../components/Bar/QuickBarOrderModal/QuickBarOrderModal.tsx';
import { Staff } from '../../../generated/zesty.types.ts';
import { useBarData, useBarColumns, useBarHandlers } from './Bar.hooks.ts';

const Bar = () => {
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedBartenderId, setSelectedBartenderId] = useState('');

  const {
    orderDishes,
    bartenders,
    loading,
    error,
    refetch,
  } = useBarData(null);

  const { columns } = useBarColumns(orderDishes);

  const {
    assignBartenderModalDish,
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
    handleAdvanceStatus,
    handleRevertStatus,
    handleStartPreparingWithBartender,
    handleOpenAssignBartenderModal,
    handleCloseAssignBartenderModal,
  } = useBarHandlers(refetch);

  const handleBartenderSelect = (e: SelectChangeEvent) => {
    setSelectedBartenderId(e.target.value);
  };

  const handleStartPreparing = () => {
    if (assignBartenderModalDish && selectedBartenderId) {
      handleStartPreparingWithBartender(assignBartenderModalDish._id, selectedBartenderId);
      setSelectedBartenderId('');
    }
  };

  const handleCloseModal = () => {
    handleCloseAssignBartenderModal();
    setSelectedBartenderId('');
  };

  if (loading && orderDishes.length === 0) {
    return (
      <Box
        sx={
          {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexGrow: 1,
            bgcolor: '#f8fafc',
          }
        }
      >
        <CircularProgress size={ 48 } sx={ { color: '#8b5cf6' } } />
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        sx={
          {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexGrow: 1,
            bgcolor: '#f8fafc',
            p: 4,
          }
        }
      >
        <Alert
          severity="error"
          sx={ { borderRadius: 2, maxWidth: 500 } }
        >
          Помилка завантаження: { error.message }
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={ { flexGrow: 1, bgcolor: '#f8fafc', p: 4 } }>
      <Box sx={ { mb: 3 } }>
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
          Бар
        </Typography>
        <Typography variant="body2" sx={ { color: '#64748b' } }>
          Керуйте замовленнями напоїв та відстежуйте їх статус
        </Typography>
      </Box>

      <BarFilterBar onRefresh={ refetch } onNewOrder={ () => setOrderModalOpen(true) } />

      <Box
        sx={
          {
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 3,
          }
        }
      >
        {
          columns.map((column) => (
            <BarKanbanColumn
              key={ column.status }
              column={ column }
              onAdvanceStatus={ handleAdvanceStatus }
              onRevertStatus={ handleRevertStatus }
              onOpenAssignBartender={ handleOpenAssignBartenderModal }
            />
          ))
        }
      </Box>

      <Dialog
        open={ !!assignBartenderModalDish }
        onClose={ handleCloseModal }
        maxWidth="xs"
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
              fontWeight: 600,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }
          }
        >
          Почати готувати
          <IconButton onClick={ handleCloseModal } size="small" sx={ { color: '#94a3b8' } }>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {
            assignBartenderModalDish && (
              <Box sx={ { mt: 1 } }>
                <Typography variant="body2" sx={ { color: '#64748b', mb: 2.5 } }>
                  Напій: <strong style={ { color: '#1e293b' } }>{ assignBartenderModalDish.dish?.title }</strong>
                </Typography>
                <FormControl fullWidth>
                  <InputLabel>Оберіть бармена</InputLabel>
                  <Select
                    value={ selectedBartenderId }
                    label="Оберіть бармена"
                    onChange={ handleBartenderSelect }
                  >
                    {
                      bartenders.map((bartender: Staff) => (
                        <MenuItem key={ bartender._id } value={ bartender._id }>
                          { bartender.firstName } { bartender.lastName }
                        </MenuItem>
                      ))
                    }
                  </Select>
                </FormControl>
              </Box>
            )
          }
        </DialogContent>
        <DialogActions sx={ { p: 3, pt: 2, gap: 1.5 } }>
          <Button
            onClick={ handleCloseModal }
            sx={
              {
                color: '#64748b',
                fontWeight: 500,
                px: 3,
                '&:hover': { backgroundColor: '#f1f5f9' },
              }
            }
          >
            Скасувати
          </Button>
          <Button
            variant="contained"
            onClick={ handleStartPreparing }
            disabled={ !selectedBartenderId }
            sx={
              {
                px: 3,
                background: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
                boxShadow: '0 4px 14px 0 rgb(139 92 246 / 0.3)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%)',
                },
                '&:disabled': {
                  background: '#e2e8f0',
                },
              }
            }
          >
            Почати готувати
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

      <QuickBarOrderModal
        open={ orderModalOpen }
        onClose={ () => setOrderModalOpen(false) }
        onSuccess={ refetch }
      />
    </Box>
  );
};

export default Bar;
