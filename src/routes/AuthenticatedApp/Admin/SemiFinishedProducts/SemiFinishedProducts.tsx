import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import EventBusyIcon from '@mui/icons-material/EventBusy';
import FactoryIcon from '@mui/icons-material/Factory';
import InventoryIcon from '@mui/icons-material/Inventory';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import Alert from '@mui/material/Alert';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { useState, useEffect } from 'react';
import {
  AdminDataTable,
  AdminDeleteDialog,
  AdminFilterBar,
  AdminPageHeader,
  AdminStatsCard,
  Column,
} from '../../../../components/Admin/common';
import {
  SemiFinishedProduct,
  IngredientUnit,
  Ingredient,
  RecipeItemInput,
} from '../../../../generated/zesty.types.ts';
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

const getExpiryStatus = (expiryDate: string | null | undefined) => {
  if (!expiryDate) return null;
  const expiry = new Date(expiryDate);
  const now = new Date();
  const hoursUntilExpiry = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60));

  if (hoursUntilExpiry < 0) return { label: 'Прострочено', color: 'error' as const };
  if (hoursUntilExpiry <= 24) return { label: `${hoursUntilExpiry} год`, color: 'warning' as const };
  const daysUntilExpiry = Math.ceil(hoursUntilExpiry / 24);
  return { label: `${daysUntilExpiry} дн`, color: 'default' as const };
};

const stockFilterOptions = [
  { value: 'ALL', label: 'Всі' },
  { value: 'LOW', label: 'Закінчуються' },
  { value: 'OUT', label: 'Немає в наявності' },
  { value: 'OK', label: 'В наявності' },
];

type RecipeRow = {
  ingredientId: string;
  quantity: number;
};

const SemiFinishedProducts = () => {
  const { products, ingredients, loading, error, refetch } = useSemiFinishedProductsData();
  const [viewProduct, setViewProduct] = useState<SemiFinishedProduct | null>(null);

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
    produceError,
  } = useSemiFinishedProductsHandlers(refetch);

  const { filteredProducts, stats } = useSemiFinishedProductsFilters(
    products,
    searchTerm,
    stockFilter,
  );

  const [batchCount, setBatchCount] = useState(1);
  const [produceShelfLifeHours, setProduceShelfLifeHours] = useState<number | ''>('');

  useEffect(() => {
    if (isProduceOpen) {
      setBatchCount(1);
      setProduceShelfLifeHours(selectedProduct?.shelfLifeHours || '');
    }
  }, [isProduceOpen, selectedProduct?.shelfLifeHours]);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    unit: IngredientUnit.KILOGRAM,
    stock: 0,
    outputQuantity: 1,
    shelfLifeHours: 0,
    storageConditions: '',
    productionDate: '',
    expiryDate: '',
  });

  const [recipeRows, setRecipeRows] = useState<RecipeRow[]>([]);

  useEffect(() => {
    if (isFormOpen) {
      if (selectedProduct) {
        setFormData({
          title: selectedProduct.title,
          description: selectedProduct.description || '',
          unit: selectedProduct.unit,
          stock: selectedProduct.stock,
          outputQuantity: selectedProduct.outputQuantity || 1,
          shelfLifeHours: selectedProduct.shelfLifeHours || 0,
          storageConditions: selectedProduct.storageConditions || '',
          productionDate: selectedProduct.productionDate ? selectedProduct.productionDate.split('T')[0] : '',
          expiryDate: selectedProduct.expiryDate ? selectedProduct.expiryDate.split('T')[0] : '',
        });
        const existingRecipe = selectedProduct.recipe?.map((r) => ({
          ingredientId: r.ingredient,
          quantity: r.quantity,
        })) || [];
        setRecipeRows(existingRecipe.length > 0 ? existingRecipe : [{ ingredientId: '', quantity: 0 }]);
      } else {
        setFormData({
          title: '',
          description: '',
          unit: IngredientUnit.KILOGRAM,
          stock: 0,
          outputQuantity: 1,
          shelfLifeHours: 0,
          storageConditions: '',
          productionDate: '',
          expiryDate: '',
        });
        setRecipeRows([{ ingredientId: '', quantity: 0 }]);
      }
    }
  }, [isFormOpen, selectedProduct]);

  const handleAddRecipeRow = () => {
    setRecipeRows([...recipeRows, { ingredientId: '', quantity: 0 }]);
  };

  const handleRemoveRecipeRow = (index: number) => {
    setRecipeRows(recipeRows.filter((_, i) => i !== index));
  };

  const handleRecipeChange = (index: number, field: keyof RecipeRow, value: string | number) => {
    const updated = [...recipeRows];
    updated[index] = { ...updated[index], [field]: value };
    setRecipeRows(updated);
  };

  const handleFormSubmit = () => {
    const recipe: RecipeItemInput[] = recipeRows
      .filter((r) => r.ingredientId && r.quantity > 0)
      .map((r) => ({ ingredient: r.ingredientId, quantity: r.quantity }));

    handleSubmit({ ...formData, recipe });
  };

  const getIngredientById = (id: string): Ingredient | undefined => {
    return ingredients.find((ing) => ing._id === id);
  };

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
      id: 'recipe',
      label: 'Інгредієнтів',
      minWidth: 100,
      format: (value) => (value as RecipeRow[] | undefined)?.length || 0,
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
      id: 'expiryStatus',
      label: 'Термін',
      minWidth: 100,
      format: (_, row) => {
        const status = getExpiryStatus(row.expiryDate);
        if (!status) return '-';
        return <Chip label={ status.label } color={ status.color } size="small" />;
      },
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

  return (
    <Box>
      <AdminPageHeader
        title="Напівфабрикати"
        subtitle="Управління напівфабрикатами"
        onAdd={ handleOpenCreate }
        addLabel="Додати напівфабрикат"
      />

      <Grid container spacing={ 3 } sx={ { mb: 3 } }>
        <Grid size={ { xs: 12, sm: 6, md: 3 } }>
          <AdminStatsCard
            title="Всього напівфабрикатів"
            value={ stats.totalCount }
            icon={ <FactoryIcon /> }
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
            title="Немає в наявності"
            value={ stats.outOfStockCount }
            icon={ <InventoryIcon /> }
            color="error"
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
        onView={ setViewProduct }
        onEdit={ handleOpenEdit }
        onDelete={ handleOpenDelete }
        emptyMessage="Напівфабрикатів не знайдено"
      />

      <Dialog open={ isFormOpen } onClose={ handleCloseForm } maxWidth="md" fullWidth>
        <DialogTitle sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }>
          { selectedProduct ? 'Редагувати напівфабрикат' : 'Додати напівфабрикат' }
          <IconButton onClick={ handleCloseForm } size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={ 2 }>
            <Grid size={ { xs: 12, sm: 6 } }>
              <TextField
                fullWidth
                label="Назва"
                value={ formData.title }
                onChange={ (e) => setFormData({ ...formData, title: e.target.value }) }
                required
              />
            </Grid>
            <Grid size={ { xs: 12, sm: 6 } }>
              <FormControl fullWidth required>
                <InputLabel>Одиниця виміру</InputLabel>
                <Select
                  value={ formData.unit }
                  label="Одиниця виміру"
                  onChange={ (e) => setFormData({ ...formData, unit: e.target.value as IngredientUnit }) }
                >
                  {
                    Object.entries(unitFullLabels).map(([value, label]) => (
                      <MenuItem key={ value } value={ value }>{ label }</MenuItem>
                    ))
                  }
                </Select>
              </FormControl>
            </Grid>
            <Grid size={ { xs: 12, sm: 6 } }>
              <TextField
                fullWidth
                label="Поточний залишок"
                type="number"
                value={ formData.stock }
                onChange={ (e) => setFormData({ ...formData, stock: Number(e.target.value) }) }
                required
              />
            </Grid>
            <Grid size={ { xs: 12, sm: 6 } }>
              <TextField
                fullWidth
                label="Вихід з партії"
                type="number"
                value={ formData.outputQuantity }
                onChange={ (e) => setFormData({ ...formData, outputQuantity: Number(e.target.value) }) }
                required
              />
            </Grid>
            <Grid size={ { xs: 12, sm: 6 } }>
              <TextField
                fullWidth
                label="Термін придатності (годин)"
                type="number"
                value={ formData.shelfLifeHours || '' }
                onChange={ (e) => setFormData({ ...formData, shelfLifeHours: Number(e.target.value) }) }
                helperText="Для автоматичного розрахунку терміну при виробництві"
              />
            </Grid>
            <Grid size={ { xs: 12 } }>
              <TextField
                fullWidth
                label="Опис"
                value={ formData.description }
                onChange={ (e) => setFormData({ ...formData, description: e.target.value }) }
                multiline
                rows={ 2 }
              />
            </Grid>
            <Grid size={ { xs: 12 } }>
              <TextField
                fullWidth
                label="Умови зберігання"
                value={ formData.storageConditions }
                onChange={ (e) => setFormData({ ...formData, storageConditions: e.target.value }) }
              />
            </Grid>
            <Grid size={ { xs: 12, sm: 6 } }>
              <TextField
                fullWidth
                label="Дата виробництва"
                type="date"
                value={ formData.productionDate }
                onChange={ (e) => setFormData({ ...formData, productionDate: e.target.value }) }
                slotProps={ { inputLabel: { shrink: true } } }
              />
            </Grid>
            <Grid size={ { xs: 12, sm: 6 } }>
              <TextField
                fullWidth
                label="Термін придатності"
                type="date"
                value={ formData.expiryDate }
                onChange={ (e) => setFormData({ ...formData, expiryDate: e.target.value }) }
                slotProps={ { inputLabel: { shrink: true } } }
              />
            </Grid>

            <Grid size={ { xs: 12 } }>
              <Box sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, mt: 2 } }>
                <Typography variant="subtitle1" fontWeight={ 600 }>
                  Рецептура (інгредієнти)
                </Typography>
                <Button
                  startIcon={ <AddIcon /> }
                  onClick={ handleAddRecipeRow }
                  size="small"
                >
                  Додати інгредієнт
                </Button>
              </Box>

              {
                recipeRows.map((row, index) => (
                  <Box key={ index } sx={ { display: 'flex', gap: 2, mb: 1.5, alignItems: 'center' } }>
                    <Autocomplete
                      sx={ { flex: 2 } }
                      options={ ingredients }
                      getOptionLabel={ (ing: Ingredient) => `${ing.title} (${unitLabels[ing.unit]})` }
                      value={ getIngredientById(row.ingredientId) || null }
                      onChange={ (_, newValue) => handleRecipeChange(index, 'ingredientId', newValue?._id || '') }
                      renderInput={ (params) => <TextField { ...params } label="Інгредієнт" size="small" /> }
                      isOptionEqualToValue={ (option, value) => option._id === value._id }
                    />
                    <TextField
                      sx={ { flex: 1 } }
                      label="Кількість"
                      type="number"
                      size="small"
                      value={ row.quantity }
                      onChange={ (e) => handleRecipeChange(index, 'quantity', Number(e.target.value)) }
                      slotProps={ { htmlInput: { min: 0, step: 0.01 } } }
                    />
                    <IconButton
                      color="error"
                      onClick={ () => handleRemoveRecipeRow(index) }
                      disabled={ recipeRows.length === 1 }
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                ))
              }
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={ { p: 2 } }>
          <Button onClick={ handleCloseForm }>Скасувати</Button>
          <Button
            variant="contained"
            onClick={ handleFormSubmit }
            disabled={ isSubmitting || !formData.title }
          >
            { isSubmitting ? 'Збереження...' : (selectedProduct ? 'Зберегти' : 'Створити') }
          </Button>
        </DialogActions>
      </Dialog>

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
          <Box sx={ { pt: 1, display: 'flex', flexDirection: 'column', gap: 2 } }>
            {
              produceError && (
                <Alert severity="error">
                  { produceError }
                </Alert>
              )
            }
            <TextField
              fullWidth
              label="Кількість партій"
              type="number"
              value={ batchCount }
              onChange={ (e) => setBatchCount(Math.max(1, parseInt(e.target.value, 10) || 1)) }
              slotProps={ { htmlInput: { min: 1 } } }
            />
            <TextField
              fullWidth
              label="Термін зберігання (годин)"
              type="number"
              value={ produceShelfLifeHours }
              onChange={ (e) => setProduceShelfLifeHours(e.target.value === '' ? '' : Number(e.target.value)) }
              helperText={
                selectedProduct?.shelfLifeHours
                  ? `За замовчуванням: ${selectedProduct.shelfLifeHours} год`
                  : 'Не вказано в рецепті'
              }
              slotProps={ { htmlInput: { min: 1 } } }
            />
            {
              selectedProduct && (
                <Alert severity="info">
                  Буде вироблено: { batchCount * (selectedProduct.outputQuantity || 1) }
                  { ' ' }
                  { unitLabels[selectedProduct.unit] } напівфабрикату &quot;{ selectedProduct.title }&quot;
                </Alert>
              )
            }
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={ handleCloseProduce }>Скасувати</Button>
          <Button
            variant="contained"
            onClick={ () => handleProduce(batchCount, produceShelfLifeHours || undefined) }
            disabled={ isProducing }
          >
            { isProducing ? 'Виробництво...' : 'Виробити' }
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={ !!viewProduct }
        onClose={ () => setViewProduct(null) }
        maxWidth="sm"
        fullWidth
        PaperProps={ { sx: { borderRadius: 3 } } }
      >
        <DialogTitle sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }>
          <Typography variant="h6" fontWeight={ 600 }>{ viewProduct?.title }</Typography>
          <IconButton onClick={ () => setViewProduct(null) } size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {
            viewProduct && (
              <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2 } }>
                {
                  viewProduct.description && (
                    <Box>
                      <Typography variant="caption" color="text.secondary">Опис</Typography>
                      <Typography>{ viewProduct.description }</Typography>
                    </Box>
                  )
                }

                <Box sx={ { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 } }>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Залишок</Typography>
                    <Typography fontWeight={ 500 }>
                      { viewProduct.stock.toFixed(1) } { unitLabels[viewProduct.unit] }
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Вихід з партії</Typography>
                    <Typography fontWeight={ 500 }>
                      { viewProduct.outputQuantity } { unitLabels[viewProduct.unit] }
                    </Typography>
                  </Box>
                </Box>

                <Divider />

                <Box sx={ { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 } }>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Дата виробництва</Typography>
                    <Typography fontWeight={ 500 }>
                      {
                        viewProduct.productionDate
                          ? new Date(viewProduct.productionDate).toLocaleDateString('uk-UA')
                          : '-'
                      }
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Термін придатності</Typography>
                    <Typography fontWeight={ 500 }>
                      {
                        viewProduct.expiryDate
                          ? new Date(viewProduct.expiryDate).toLocaleDateString('uk-UA')
                          : '-'
                      }
                    </Typography>
                  </Box>
                </Box>

                <Box sx={ { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 } }>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Умови зберігання</Typography>
                    <Typography fontWeight={ 500 }>{ viewProduct.storageConditions || '-' }</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Термін зберігання</Typography>
                    <Typography fontWeight={ 500 }>
                      { viewProduct.shelfLifeHours ? `${viewProduct.shelfLifeHours} год` : '-' }
                    </Typography>
                  </Box>
                </Box>

                {
                  viewProduct.recipe && viewProduct.recipe.length > 0 && (
                    <>
                      <Divider />
                      <Box>
                        <Typography variant="subtitle2" fontWeight={ 600 } sx={ { mb: 1 } }>
                          Рецептура
                        </Typography>
                        {
                          viewProduct.recipe.map((item, idx) => {
                            const ing = getIngredientById(item.ingredient);
                            return (
                              <Box key={ idx } sx={ { display: 'flex', justifyContent: 'space-between', py: 0.5 } }>
                                <Typography variant="body2">{ ing?.title || 'Невідомий інгредієнт' }</Typography>
                                <Typography variant="body2" fontWeight={ 500 }>
                                  { item.quantity } { ing ? unitLabels[ing.unit] : '' }
                                </Typography>
                              </Box>
                            );
                          })
                        }
                      </Box>
                    </>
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

export default SemiFinishedProducts;
