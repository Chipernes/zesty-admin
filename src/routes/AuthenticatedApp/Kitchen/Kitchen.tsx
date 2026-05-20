import CloseIcon from '@mui/icons-material/Close';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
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
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
} from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import KanbanColumn from '../../../components/Kitchen/KanbanColumn.tsx';
import KitchenFilterBar from '../../../components/Kitchen/KitchenFilterBar.tsx';
import { Staff, TableSection, IngredientUnit } from '../../../generated/zesty.types.ts';
import { useKitchenData, useKitchenColumns, useKitchenHandlers } from './Kitchen.hooks.ts';

const unitLabels: Record<IngredientUnit, string> = {
  [IngredientUnit.GRAM]: 'г',
  [IngredientUnit.KILOGRAM]: 'кг',
  [IngredientUnit.LITER]: 'л',
  [IngredientUnit.MILLILITER]: 'мл',
  [IngredientUnit.PIECE]: 'шт',
};

const Kitchen = () => {
  const navigate = useNavigate();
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
    missingItemsDialogOpen,
    currentMissingItems,
    handleAdvanceStatus,
    handleRevertStatus,
    handleStartCookingWithCook,
    handleOpenAssignCookModal,
    handleCloseAssignCookModal,
    handleCloseMissingItemsDialog,
    handleProceedAnyway,
  } = useKitchenHandlers(refetch);

  const [selectedCookId, setSelectedCookId] = useState('');

  const handleCookSelect = (e: SelectChangeEvent) => {
    setSelectedCookId(e.target.value);
  };

  const handleStartCooking = () => {
    if (assignCookModalDish && selectedCookId) {
      handleStartCookingWithCook(
        assignCookModalDish._id,
        selectedCookId,
        assignCookModalDish.dish._id,
        assignCookModalDish.quantity,
      );
      setSelectedCookId('');
    }
  };

  const handleCloseModal = () => {
    handleCloseAssignCookModal();
    setSelectedCookId('');
  };

  const handleGoToSemiFinishedProducts = () => {
    handleCloseMissingItemsDialog();
    navigate('/administration/semi-finished-products');
  };

  const handleGoToIngredients = () => {
    handleCloseMissingItemsDialog();
    navigate('/administration/ingredients');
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
        <CircularProgress size={ 48 } sx={ { color: '#16a34a' } } />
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
          Кухня
        </Typography>
        <Typography variant="body2" sx={ { color: '#64748b' } }>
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
              onRevertStatus={ handleRevertStatus }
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
            assignCookModalDish && (
              <Box sx={ { mt: 1 } }>
                <Typography variant="body2" sx={ { color: '#64748b', mb: 2.5 } }>
                  Страва: <strong style={ { color: '#1e293b' } }>{ assignCookModalDish.dish?.title }</strong>
                </Typography>
                <FormControl fullWidth>
                  <InputLabel>Оберіть кухаря</InputLabel>
                  <Select
                    value={ selectedCookId }
                    label="Оберіть кухаря"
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
            onClick={ handleStartCooking }
            disabled={ !selectedCookId }
            sx={
              {
                px: 3,
                background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
                boxShadow: '0 4px 14px 0 rgb(245 158 11 / 0.3)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)',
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

      <Dialog
        open={ missingItemsDialogOpen }
        onClose={ handleCloseMissingItemsDialog }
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
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              color: '#b45309',
            }
          }
        >
          <WarningAmberIcon sx={ { color: '#f59e0b' } } />
          Недостатньо інгредієнтів
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={ { color: '#64748b', mb: 2 } }>
            Для приготування цієї страви не вистачає наступних компонентів:
          </Typography>
          <List dense>
            {
              currentMissingItems.map((item, index) => (
                <ListItem key={ index } sx={ { py: 1 } }>
                  <ListItemIcon sx={ { minWidth: 36 } }>
                    <Chip
                      size="small"
                      label={ item.itemType === 'semiFinishedProduct' ? 'НФ' : 'Інг' }
                      color={ item.itemType === 'semiFinishedProduct' ? 'secondary' : 'primary' }
                      sx={ { fontSize: '0.7rem', height: 20 } }
                    />
                  </ListItemIcon>
                  <ListItemText
                    primary={ item.itemTitle }
                    secondary={
                      `Потрібно: ${item.required} ${unitLabels[item.unit as IngredientUnit] || item.unit},
                       в наявності: ${item.available} ${unitLabels[item.unit as IngredientUnit] || item.unit}`
                    }
                    primaryTypographyProps={ { fontWeight: 500, color: '#1e293b' } }
                    secondaryTypographyProps={ { color: '#ef4444' } }
                  />
                </ListItem>
              ))
            }
          </List>
        </DialogContent>
        <DialogActions sx={ { p: 3, pt: 1, flexWrap: 'wrap', gap: 1 } }>
          {
            currentMissingItems.some((item) => item.itemType === 'semiFinishedProduct') && (
              <Button
                variant="outlined"
                onClick={ handleGoToSemiFinishedProducts }
                sx={ { borderColor: '#94a3b8', color: '#475569' } }
              >
                Виробити напівфабрикати
              </Button>
            )
          }
          {
            currentMissingItems.some((item) => item.itemType === 'ingredient') && (
              <Button
                variant="outlined"
                onClick={ handleGoToIngredients }
                sx={ { borderColor: '#94a3b8', color: '#475569' } }
              >
                Додати інгредієнти
              </Button>
            )
          }
          <Box sx={ { flexGrow: 1 } } />
          <Button
            onClick={ handleCloseMissingItemsDialog }
            sx={ { color: '#64748b' } }
          >
            Скасувати
          </Button>
          <Button
            variant="contained"
            onClick={ handleProceedAnyway }
            sx={
              {
                background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)',
                },
              }
            }
          >
            Готувати все одно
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
    </Box>
  );
};

export default Kitchen;
