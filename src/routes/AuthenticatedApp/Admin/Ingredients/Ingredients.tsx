import CloseIcon from '@mui/icons-material/Close';
import EventBusyIcon from '@mui/icons-material/EventBusy';
import InventoryIcon from '@mui/icons-material/Inventory';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import {
  AdminDataTable,
  AdminDeleteDialog,
  AdminFilterBar,
  AdminFormModal,
  AdminPageHeader,
  AdminStatsCard,
  Column,
  FormField,
} from '../../../../components/Admin/common';
import { Ingredient, IngredientUnit } from '../../../../generated/zesty.types.ts';
import {
  useIngredientsData,
  useIngredientsFilters,
  useIngredientsHandlers,
} from './Ingredients.hooks.ts';

const unitLabels: Record<IngredientUnit, string> = {
  [IngredientUnit.GRAM]: 'г',
  [IngredientUnit.KILOGRAM]: 'кг',
  [IngredientUnit.LITER]: 'л',
  [IngredientUnit.MILLILITER]: 'мл',
  [IngredientUnit.PIECE]: 'шт',
};

const unitFullLabels: Record<IngredientUnit, string> = {
  [IngredientUnit.GRAM]: 'Грами',
  [IngredientUnit.KILOGRAM]: 'Кілограми',
  [IngredientUnit.LITER]: 'Літри',
  [IngredientUnit.MILLILITER]: 'Мілілітри',
  [IngredientUnit.PIECE]: 'Штуки',
};

const getStockStatus = (stock: number, minStockLevel: number) => {
  if (stock <= 0) return { label: 'Немає', color: 'error' as const };
  if (stock <= minStockLevel) return { label: 'Мало', color: 'warning' as const };
  return { label: 'В наявності', color: 'success' as const };
};

const getExpiryStatus = (expiryDate: string | null | undefined) => {
  if (!expiryDate) return null;
  const expiry = new Date(expiryDate);
  const now = new Date();
  const daysUntilExpiry = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  if (daysUntilExpiry < 0) return { label: 'Прострочено', color: 'error' as const };
  if (daysUntilExpiry <= 7) return { label: `${daysUntilExpiry} дн`, color: 'warning' as const };
  return { label: `${daysUntilExpiry} дн`, color: 'default' as const };
};

const columns: Column<Ingredient>[] = [
  { id: 'title', label: 'Назва', minWidth: 180 },
  {
    id: 'stock',
    label: 'Залишок',
    minWidth: 120,
    format: (value, row) => `${Number(value).toFixed(1)} ${unitLabels[row.unit]}`,
  },
  {
    id: 'minStockLevel',
    label: 'Мін. рівень',
    minWidth: 100,
    format: (value, row) => `${Number(value).toFixed(1)} ${unitLabels[row.unit]}`,
  },
  {
    id: 'status',
    label: 'Статус',
    minWidth: 120,
    format: (_, row) => {
      const status = getStockStatus(row.stock, row.minStockLevel);
      return <Chip label={ status.label } color={ status.color } size="small" />;
    },
  },
  {
    id: 'costPerUnit',
    label: 'Ціна за од.',
    minWidth: 100,
    format: (value) => `${Number(value).toFixed(2)} грн`,
  },
  {
    id: 'isAllergic',
    label: 'Алерген',
    minWidth: 80,
    format: (value) => (value ? <Chip label="Так" color="warning" size="small" /> : '-'),
  },
  {
    id: 'expiryDate',
    label: 'Термін',
    minWidth: 100,
    format: (value) => {
      const status = getExpiryStatus(value as string);
      if (!status) return '-';
      return <Chip label={ status.label } color={ status.color } size="small" />;
    },
  },
];

const formFields: FormField[] = [
  { name: 'title', label: 'Назва', type: 'text', required: true },
  {
    name: 'unit',
    label: 'Одиниця виміру',
    type: 'select',
    required: true,
    options: Object.entries(unitFullLabels).map(([value, label]) => ({ value, label })),
  },
  { name: 'stock', label: 'Поточний залишок', type: 'number', required: true },
  { name: 'minStockLevel', label: 'Мінімальний рівень', type: 'number' },
  { name: 'costPerUnit', label: 'Вартість за одиницю (грн)', type: 'number' },
  {
    name: 'isAllergic',
    label: 'Є алергеном',
    type: 'select',
    required: true,
    options: [
      { value: 'false', label: 'Ні' },
      { value: 'true', label: 'Так' },
    ],
  },
  { name: 'receivedDate', label: 'Дата отримання', type: 'date' },
  { name: 'expiryDate', label: 'Термін придатності', type: 'date' },
  { name: 'storageConditions', label: 'Умови зберігання', type: 'text' },
  { name: 'supplier', label: 'Постачальник', type: 'text' },
  { name: 'batchNote', label: 'Примітки партії', type: 'textarea' },
  { name: 'photo', label: 'URL фото (опціонально)', type: 'text' },
];

const stockFilterOptions = [
  { value: 'ALL', label: 'Всі' },
  { value: 'LOW', label: 'Закінчуються' },
  { value: 'OUT', label: 'Немає в наявності' },
  { value: 'OK', label: 'В наявності' },
];

const Ingredients = () => {
  const { ingredients, loading, error, refetch } = useIngredientsData();
  const [viewIngredient, setViewIngredient] = useState<Ingredient | null>(null);

  const {
    isFormOpen,
    isDeleteOpen,
    selectedIngredient,
    searchTerm,
    stockFilter,
    setSearchTerm,
    setStockFilter,
    handleOpenCreate,
    handleOpenEdit,
    handleOpenDelete,
    handleCloseForm,
    handleCloseDelete,
    handleSubmit,
    handleDelete,
    isSubmitting,
    isDeleting,
  } = useIngredientsHandlers(refetch);

  const { filteredIngredients, stats } = useIngredientsFilters(
    ingredients,
    searchTerm,
    stockFilter,
  );

  if (error) {
    return (
      <Box>
        <AdminPageHeader title="Управління складом" />
        <Alert severity="error">Помилка завантаження даних: { error.message }</Alert>
      </Box>
    );
  }

  const initialValues = selectedIngredient
    ? {
      title: selectedIngredient.title,
      unit: selectedIngredient.unit,
      stock: selectedIngredient.stock,
      minStockLevel: selectedIngredient.minStockLevel || 0,
      costPerUnit: selectedIngredient.costPerUnit || 0,
      isAllergic: String(selectedIngredient.isAllergic),
      photo: selectedIngredient.photo || '',
      receivedDate: selectedIngredient.receivedDate || '',
      expiryDate: selectedIngredient.expiryDate || '',
      storageConditions: selectedIngredient.storageConditions || '',
      supplier: selectedIngredient.supplier || '',
      batchNote: selectedIngredient.batchNote || '',
    }
    : {
      title: '',
      unit: IngredientUnit.KILOGRAM,
      stock: 0,
      minStockLevel: 0,
      costPerUnit: 0,
      isAllergic: 'false',
      photo: '',
      receivedDate: '',
      expiryDate: '',
      storageConditions: '',
      supplier: '',
      batchNote: '',
    };

  return (
    <Box>
      <AdminPageHeader
        title="Управління складом"
        subtitle="Інгредієнти та залишки"
        onAdd={ handleOpenCreate }
        addLabel="Додати інгредієнт"
      />

      <Grid container spacing={ 3 } sx={ { mb: 3 } }>
        <Grid size={ { xs: 12, sm: 6, md: 3 } }>
          <AdminStatsCard
            title="Всього інгредієнтів"
            value={ stats.totalCount }
            icon={ <InventoryIcon /> }
            color="primary"
          />
        </Grid>
        <Grid size={ { xs: 12, sm: 6, md: 3 } }>
          <AdminStatsCard
            title="Закінчуються"
            value={ stats.lowStockCount }
            icon={ <WarningAmberIcon /> }
            color="warning"
          />
        </Grid>
        <Grid size={ { xs: 12, sm: 6, md: 3 } }>
          <AdminStatsCard
            title="Прострочено"
            value={ stats.expiredCount }
            icon={ <EventBusyIcon /> }
            color="error"
          />
        </Grid>
        <Grid size={ { xs: 12, sm: 6, md: 3 } }>
          <AdminStatsCard
            title="Загальна вартість"
            value={ `${stats.totalValue.toFixed(2)} грн` }
            icon={ <LocalOfferIcon /> }
            color="success"
          />
        </Grid>
      </Grid>

      <AdminFilterBar
        searchValue={ searchTerm }
        onSearchChange={ setSearchTerm }
        searchPlaceholder="Пошук за назвою..."
        filters={
          [
            {
              name: 'stock',
              label: 'Статус',
              value: stockFilter,
              options: stockFilterOptions,
              onChange: (v) => setStockFilter(v),
            },
          ]
        }
      />

      <AdminDataTable
        columns={ columns }
        data={ filteredIngredients }
        loading={ loading }
        onView={ setViewIngredient }
        onEdit={ handleOpenEdit }
        onDelete={ handleOpenDelete }
        emptyMessage="Інгредієнтів не знайдено"
      />

      <AdminFormModal
        open={ isFormOpen }
        onClose={ handleCloseForm }
        title={ selectedIngredient ? 'Редагувати інгредієнт' : 'Додати інгредієнт' }
        fields={ formFields }
        initialValues={ initialValues }
        onSubmit={ handleSubmit }
        loading={ isSubmitting }
        submitLabel={ selectedIngredient ? 'Зберегти' : 'Створити' }
      />

      <AdminDeleteDialog
        open={ isDeleteOpen }
        onClose={ handleCloseDelete }
        onConfirm={ handleDelete }
        title="Видалити інгредієнт?"
        message={ `Ви впевнені, що хочете видалити "${selectedIngredient?.title}"?` }
        loading={ isDeleting }
      />

      <Dialog
        open={ !!viewIngredient }
        onClose={ () => setViewIngredient(null) }
        maxWidth="sm"
        fullWidth
        PaperProps={ { sx: { borderRadius: 3 } } }
      >
        <DialogTitle sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }>
          <Typography variant="h6" fontWeight={ 600 }>{ viewIngredient?.title }</Typography>
          <IconButton onClick={ () => setViewIngredient(null) } size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {
            viewIngredient && (
              <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2 } }>
                <Box sx={ { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 } }>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Залишок</Typography>
                    <Typography fontWeight={ 500 }>
                      { viewIngredient.stock.toFixed(1) } { unitLabels[viewIngredient.unit] }
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Мін. рівень</Typography>
                    <Typography fontWeight={ 500 }>
                      { viewIngredient.minStockLevel.toFixed(1) } { unitLabels[viewIngredient.unit] }
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Ціна за одиницю</Typography>
                    <Typography fontWeight={ 500 }>{ viewIngredient.costPerUnit.toFixed(2) } грн</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Алерген</Typography>
                    <Typography fontWeight={ 500 }>{ viewIngredient.isAllergic ? 'Так' : 'Ні' }</Typography>
                  </Box>
                </Box>

                <Divider />

                <Box sx={ { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 } }>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Дата отримання</Typography>
                    <Typography fontWeight={ 500 }>
                      {
                        viewIngredient.receivedDate
                          ? new Date(viewIngredient.receivedDate).toLocaleDateString('uk-UA')
                          : '-'
                      }
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Термін придатності</Typography>
                    <Typography fontWeight={ 500 }>
                      {
                        viewIngredient.expiryDate
                          ? new Date(viewIngredient.expiryDate).toLocaleDateString('uk-UA')
                          : '-'
                      }
                    </Typography>
                  </Box>
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary">Умови зберігання</Typography>
                  <Typography fontWeight={ 500 }>{ viewIngredient.storageConditions || '-' }</Typography>
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary">Постачальник</Typography>
                  <Typography fontWeight={ 500 }>{ viewIngredient.supplier || '-' }</Typography>
                </Box>

                {
                  viewIngredient.batchNote && (
                    <Box>
                      <Typography variant="caption" color="text.secondary">Примітки партії</Typography>
                      <Typography fontWeight={ 500 }>{ viewIngredient.batchNote }</Typography>
                    </Box>
                  )
                }
              </Box>
            )
          }
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default Ingredients;
