import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Snackbar,
} from '@mui/material';
import { useState } from 'react';
import BarFilterBar from '../../../components/Bar/BarFilterBar.tsx';
import BarKanbanColumn from '../../../components/Bar/BarKanbanColumn.tsx';
import QuickBarOrderModal from '../../../components/Bar/QuickBarOrderModal/QuickBarOrderModal.tsx';
import { useBarData, useBarColumns, useBarHandlers } from './Bar.hooks.ts';

const Bar = () => {
  const [orderModalOpen, setOrderModalOpen] = useState(false);

  const {
    orderDishes,
    loading,
    error,
    refetch,
  } = useBarData(null);

  const { columns } = useBarColumns(orderDishes);

  const {
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
    handleAdvanceStatus,
    handleRevertStatus,
  } = useBarHandlers(refetch);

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
            />
          ))
        }
      </Box>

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
