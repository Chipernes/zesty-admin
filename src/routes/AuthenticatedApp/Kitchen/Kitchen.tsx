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
  SelectChangeEvent,
} from '@mui/material';
import { useState } from 'react';
import KanbanColumn from '../../../components/Kitchen/KanbanColumn.tsx';
import KitchenFilterBar from '../../../components/Kitchen/KitchenFilterBar.tsx';
import { Staff, TableSection } from '../../../generated/zesty.types.ts';
import { useKitchenData, useKitchenColumns, useKitchenHandlers } from './Kitchen.hooks.ts';

const Kitchen = () => {
  const [sectionFilter, setSectionFilter] = useState<TableSection | null>(null);

  const {
    orderDishes,
    cooks,
    loading,
    error,
    refetch,
  } = useKitchenData(sectionFilter);

  const { columns } = useKitchenColumns(orderDishes);

  const {
    assignCookModalDish,
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
    handleAdvanceStatus,
    handleAssignCook,
    handleOpenAssignCookModal,
    handleCloseAssignCookModal,
  } = useKitchenHandlers(refetch);

  const [selectedCookId, setSelectedCookId] = useState('');

  const handleCookSelect = (e: SelectChangeEvent) => {
    setSelectedCookId(e.target.value);
  };

  const handleSaveAssignCook = () => {
    if (assignCookModalDish && selectedCookId) {
      handleAssignCook(assignCookModalDish._id, selectedCookId);
      setSelectedCookId('');
    }
  };

  const handleCloseModal = () => {
    handleCloseAssignCookModal();
    setSelectedCookId('');
  };

  if (loading && orderDishes.length === 0) {
    return (
      <Box className="flex justify-center items-center flex-1 bg-gray-50">
        <CircularProgress size={ 60 } />
      </Box>
    );
  }

  if (error) {
    return (
      <Box className="flex justify-center items-center flex-1 bg-gray-50 p-4">
        <Alert severity="error">
          Помилка завантаження: { error.message }
        </Alert>
      </Box>
    );
  }

  return (
    <Box className="flex-1 bg-gray-50" sx={ { p: 3 } }>
      <Box sx={ { mb: 2 } }>
        <Typography variant="h4" component="h1" className="mb-1 font-bold">
          Кухня
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Керуйте стравами до приготування та відстежуйте їх статус
        </Typography>
      </Box>

      <KitchenFilterBar
        sectionFilter={ sectionFilter }
        onSectionChange={ setSectionFilter }
        onRefresh={ refetch }
      />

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
            <KanbanColumn
              key={ column.status }
              column={ column }
              onAdvanceStatus={ handleAdvanceStatus }
              onOpenAssignCook={ handleOpenAssignCookModal }
            />
          ))
        }
      </Box>

      <Dialog
        open={ !!assignCookModalDish }
        onClose={ handleCloseModal }
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Призначити кухаря</DialogTitle>
        <DialogContent>
          {
            assignCookModalDish && (
              <Box sx={ { mt: 1 } }>
                <Typography variant="body2" color="text.secondary" sx={ { mb: 2 } }>
                  Страва: <strong>{ assignCookModalDish.dish?.title }</strong>
                </Typography>
                <FormControl fullWidth size="small">
                  <InputLabel>Кухар</InputLabel>
                  <Select
                    value={ selectedCookId }
                    label="Кухар"
                    onChange={ handleCookSelect }
                  >
                    {
                      cooks.map((cook: Staff) => (
                        <MenuItem key={ cook._id } value={ cook._id }>
                          { cook.firstName } { cook.lastName }
                        </MenuItem>
                      ))
                    }
                  </Select>
                </FormControl>
              </Box>
            )
          }
        </DialogContent>
        <DialogActions>
          <Button onClick={ handleCloseModal }>
            Скасувати
          </Button>
          <Button
            variant="contained"
            onClick={ handleSaveAssignCook }
            disabled={ !selectedCookId }
          >
            Зберегти
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={ snackbarOpen }
        autoHideDuration={ 3000 }
        onClose={ () => setSnackbarOpen(false) }
        message={ snackbarMessage }
      />
    </Box>
  );
};

export default Kitchen;
