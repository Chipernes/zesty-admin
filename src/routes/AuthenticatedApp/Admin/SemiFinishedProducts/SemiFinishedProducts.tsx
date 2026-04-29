import FactoryIcon from '@mui/icons-material/Factory';
import InventoryIcon from '@mui/icons-material/Inventory';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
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
import { SemiFinishedProduct, IngredientUnit } from '../../../../generated/zesty.types.ts';
import {
  useSemiFinishedProductsData,
  useSemiFinishedProductsFilters,
  useSemiFinishedProductsHandlers,
} from './SemiFinishedProducts.hooks.ts';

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

const getStockStatus = (stock: number) => {
  if (stock <= 0) return { label: 'Немає', color: 'error' as const };
  if (stock <= 10) return { label: 'Мало', color: 'warning' as const };
  return { label: 'В наявності', color: 'success' as const };
};

const formFields: FormField[] = [
  { name: 'title', label: 'Назва', type: 'text', required: true },
  { name: 'description', label: 'Опис', type: 'text' },
  {
    name: 'unit',
    label: 'Одиниця виміру',
    type: 'select',
    required: true,
    options: Object.entries(unitFullLabels).map(([value, label]) => ({ value, label })),
  },
  { name: 'stock', label: 'Поточний залишок', type: 'number', required: true },
  { name: 'outputQuantity', label: 'Вихід з партії', type: 'number', required: true },
  { name: 'storageConditions', label: 'Умови зберігання', type: 'text' },
  { name: 'photo', label: 'URL фото (опціонально)', type: 'text' },
];

const stockFilterOptions = [
  { value: 'ALL', label: 'Всі' },
  { value: 'LOW', label: 'Закінчуються' },
  { value: 'OUT', label: 'Немає в наявності' },
  { value: 'OK', label: 'В наявності' },
];

const SemiFinishedProducts = () => {
  const { products, loading, error, refetch } = useSemiFinishedProductsData();

  const {
    isFormOpen,
    isDeleteOpen,
    isProduceOpen,
    selectedProduct,
    searchTerm,
    stockFilter,
    setSearchTerm,
    setStockFilter,
    handleOpenCreate,
    handleOpenEdit,
    handleOpenDelete,
    handleOpenProduce,
    handleCloseForm,
    handleCloseDelete,
    handleCloseProduce,
    handleSubmit,
    handleDelete,
    handleProduce,
    isSubmitting,
    isDeleting,
    isProducing,
  } = useSemiFinishedProductsHandlers(refetch);

  const { filteredProducts, stats } = useSemiFinishedProductsFilters(
    products,
    searchTerm,
    stockFilter,
  );

  const [batchCount, setBatchCount] = useState(1);

  const columns: Column<SemiFinishedProduct>[] = [
    { id: 'title', label: 'Назва', minWidth: 180 },
    {
      id: 'stock',
      label: 'Залишок',
      minWidth: 120,
      format: (value, row) => `${Number(value).toFixed(1)} ${unitLabels[row.unit]}`,
    },
    {
      id: 'outputQuantity',
      label: 'Вихід',
      minWidth: 80,
      format: (value, row) => `${value} ${unitLabels[row.unit]}`,
    },
    {
      id: 'status',
      label: 'Статус',
      minWidth: 120,
      format: (_, row) => {
        const status = getStockStatus(row.stock);
        return <Chip label={ status.label } color={ status.color } size="small" />;
      },
    },
    {
      id: 'productionDate',
      label: 'Вироблено',
      minWidth: 120,
      format: (value) => (value ? new Date(value as string).toLocaleDateString('uk-UA') : '-'),
    },
    {
      id: 'actions',
      label: '',
      minWidth: 60,
      format: (_, row) => (
        <Tooltip title="Виробити партію">
          <IconButton
            size="small"
            color="primary"
            onClick={
              (e) => {
                e.stopPropagation();
                handleOpenProduce(row);
              }
            }
          >
            <PlayArrowIcon />
          </IconButton>
        </Tooltip>
      ),
    },
  ];

  if (error) {
    return (
      <Box>
        <AdminPageHeader title="Напівфабрикати" />
        <Alert severity="error">Помилка завантаження даних: { error.message }</Alert>
      </Box>
    );
  }

  const initialValues = selectedProduct
    ? {
      title: selectedProduct.title,
      description: selectedProduct.description || '',
      unit: selectedProduct.unit,
      stock: selectedProduct.stock,
      outputQuantity: selectedProduct.outputQuantity || 1,
      storageConditions: selectedProduct.storageConditions || '',
      photo: selectedProduct.photo || '',
    }
    : {
      title: '',
      description: '',
      unit: IngredientUnit.KILOGRAM,
      stock: 0,
      outputQuantity: 1,
      storageConditions: '',
      photo: '',
    };

  return (
    <Box>
      <AdminPageHeader
        title="Напівфабрикати"
        subtitle="Управління напівфабрикатами"
        onAdd={ handleOpenCreate }
        addLabel="Додати напівфабрикат"
      />

      <Grid container spacing={ 3 } sx={ { mb: 3 } }>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Всього напівфабрикатів"
            value={ stats.totalCount }
            icon={ <FactoryIcon /> }
            color="primary"
          />
        </Grid>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Закінчуються"
            value={ stats.lowStockCount }
            icon={ <WarningAmberIcon /> }
            color="warning"
          />
        </Grid>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Немає в наявності"
            value={ stats.outOfStockCount }
            icon={ <InventoryIcon /> }
            color="error"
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
        data={ filteredProducts }
        loading={ loading }
        onEdit={ handleOpenEdit }
        onDelete={ handleOpenDelete }
        emptyMessage="Напівфабрикатів не знайдено"
      />

      <AdminFormModal
        open={ isFormOpen }
        onClose={ handleCloseForm }
        title={ selectedProduct ? 'Редагувати напівфабрикат' : 'Додати напівфабрикат' }
        fields={ formFields }
        initialValues={ initialValues }
        onSubmit={ handleSubmit }
        loading={ isSubmitting }
        submitLabel={ selectedProduct ? 'Зберегти' : 'Створити' }
      />

      <AdminDeleteDialog
        open={ isDeleteOpen }
        onClose={ handleCloseDelete }
        onConfirm={ handleDelete }
        title="Видалити напівфабрикат?"
        message={ `Ви впевнені, що хочете видалити "${selectedProduct?.title}"?` }
        loading={ isDeleting }
      />

      <Dialog open={ isProduceOpen } onClose={ handleCloseProduce } maxWidth="xs" fullWidth>
        <DialogTitle>Виробити партію</DialogTitle>
        <DialogContent>
          <Box sx={ { pt: 1 } }>
            <TextField
              fullWidth
              label="Кількість партій"
              type="number"
              value={ batchCount }
              onChange={ (e) => setBatchCount(Math.max(1, parseInt(e.target.value, 10) || 1)) }
              slotProps={ { htmlInput: { min: 1 } } }
            />
            {
              selectedProduct && (
                <Box sx={ { mt: 2 } }>
                  <Alert severity="info">
                  Буде вироблено: { batchCount * (selectedProduct.outputQuantity || 1) }
                    { ' ' }
                    { unitLabels[selectedProduct.unit] } напівфабрикату &quot;{ selectedProduct.title }&quot;
                  </Alert>
                </Box>
              )
            }
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={ handleCloseProduce }>Скасувати</Button>
          <Button
            variant="contained"
            onClick={ () => handleProduce(batchCount) }
            disabled={ isProducing }
          >
            { isProducing ? 'Виробництво...' : 'Виробити' }
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SemiFinishedProducts;
