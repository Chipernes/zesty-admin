import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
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
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { useState, useEffect } from 'react';
import {
  AdminDataTable,
  AdminDeleteDialog,
  AdminFilterBar,
  AdminPageHeader,
  Column,
} from '../../../../components/Admin/common';
import {
  Dish,
  DishIngredient,
  DishStatus,
  Ingredient,
  SemiFinishedProduct,
  IngredientUnit,
  DishIngredientItemInput,
} from '../../../../generated/zesty.types.ts';
import {
  useDishManagementData,
  useDishManagementFilters,
  useDishManagementHandlers,
} from './DishManagement.hooks.ts';

const statusLabels: Record<DishStatus, string> = {
  [DishStatus.AVAILABLE]: 'Доступна',
  [DishStatus.OUT_OF_STOCK]: 'Немає в наявності',
  [DishStatus.SEASONAL]: 'Сезонна',
  [DishStatus.ARCHIVED]: 'Архів',
  [DishStatus.COMING_SOON]: 'Скоро буде',
  [DishStatus.SPECIAL]: 'Спеціальна',
  [DishStatus.HIDDEN]: 'Прихована',
};

const statusColors: Record<DishStatus, 'success' | 'warning' | 'error' | 'default' | 'info' | 'primary' | 'secondary'> = {
  [DishStatus.AVAILABLE]: 'success',
  [DishStatus.OUT_OF_STOCK]: 'error',
  [DishStatus.SEASONAL]: 'info',
  [DishStatus.ARCHIVED]: 'default',
  [DishStatus.COMING_SOON]: 'warning',
  [DishStatus.SPECIAL]: 'primary',
  [DishStatus.HIDDEN]: 'default',
};

const unitLabels: Record<IngredientUnit, string> = {
  [IngredientUnit.GRAM]: 'г',
  [IngredientUnit.KILOGRAM]: 'кг',
  [IngredientUnit.LITER]: 'л',
  [IngredientUnit.MILLILITER]: 'мл',
  [IngredientUnit.PIECE]: 'шт',
};

const columns: Column<Dish>[] = [
  { id: 'title', label: 'Назва', minWidth: 200 },
  { id: 'menu.title', label: 'Меню', minWidth: 120 },
  {
    id: 'price',
    label: 'Ціна',
    minWidth: 100,
    align: 'right',
    format: (value) => `${Number(value).toFixed(2)} грн`,
  },
  {
    id: 'status',
    label: 'Статус',
    minWidth: 140,
    format: (value) => (
      <Chip
        label={ statusLabels[value as DishStatus] }
        color={ statusColors[value as DishStatus] }
        size="small"
      />
    ),
  },
];

const statusFilterOptions = [
  { value: 'ALL', label: 'Всі статуси' },
  ...Object.entries(statusLabels).map(([value, label]) => ({ value, label })),
];

type RecipeRow = {
  type: 'ingredient' | 'semiFinishedProduct';
  itemId: string;
  quantity: number;
};

const DishManagement = () => {
  const { dishes, menus, ingredients, semiFinishedProducts, loading, error, refetch } = useDishManagementData();
  const [viewDish, setViewDish] = useState<Dish | null>(null);

  const {
    isFormOpen,
    isDeleteOpen,
    selectedDish,
    currentDishIngredients,
    searchTerm,
    statusFilter,
    menuFilter,
    menuOptions,
    setSearchTerm,
    setStatusFilter,
    setMenuFilter,
    handleOpenCreate,
    handleOpenEdit,
    handleOpenDelete,
    handleCloseForm,
    handleCloseDelete,
    handleSubmit,
    handleDelete,
    fetchDishIngredients,
    isSubmitting,
    isDeleting,
  } = useDishManagementHandlers(menus, refetch);

  const [viewIngredients, setViewIngredients] = useState<DishIngredient[]>([]);

  const { filteredDishes } = useDishManagementFilters(
    dishes,
    searchTerm,
    statusFilter,
    menuFilter,
  );

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: 0,
    menu: '',
    status: DishStatus.AVAILABLE,
    photo: '',
  });

  const [recipeRows, setRecipeRows] = useState<RecipeRow[]>([]);

  useEffect(() => {
    if (isFormOpen) {
      if (selectedDish) {
        setFormData({
          title: selectedDish.title,
          description: selectedDish.description || '',
          price: selectedDish.price,
          menu: selectedDish.menu?._id || '',
          status: selectedDish.status,
          photo: selectedDish.photo || '',
        });

        const existingRecipe = currentDishIngredients.map((di) => {
          if (di.ingredient) {
            return {
              type: 'ingredient' as const,
              itemId: di.ingredient._id,
              quantity: di.quantity,
            };
          }
          if (di.semiFinishedProduct) {
            return {
              type: 'semiFinishedProduct' as const,
              itemId: di.semiFinishedProduct._id,
              quantity: di.quantity,
            };
          }
          return null;
        }).filter(Boolean) as RecipeRow[];

        setRecipeRows(existingRecipe.length > 0 ? existingRecipe : []);
      } else {
        setFormData({
          title: '',
          description: '',
          price: 0,
          menu: menus[0]?._id || '',
          status: DishStatus.AVAILABLE,
          photo: '',
        });
        setRecipeRows([]);
      }
    }
  }, [isFormOpen, selectedDish, currentDishIngredients, menus]);

  const handleAddRecipeRow = () => {
    setRecipeRows([...recipeRows, { type: 'ingredient', itemId: '', quantity: 0 }]);
  };

  const handleRemoveRecipeRow = (index: number) => {
    setRecipeRows(recipeRows.filter((_, i) => i !== index));
  };

  const handleRecipeChange = <K extends keyof RecipeRow>(index: number, field: K, value: RecipeRow[K]) => {
    const updated = [...recipeRows];
    updated[index] = { ...updated[index], [field]: value };
    if (field === 'type') {
      updated[index].itemId = '';
    }
    setRecipeRows(updated);
  };

  const getIngredientById = (id: string): Ingredient | undefined => {
    return ingredients.find((ing) => ing._id === id);
  };

  const getSfpById = (id: string): SemiFinishedProduct | undefined => {
    return semiFinishedProducts.find((sfp) => sfp._id === id);
  };

  const handleFormSubmit = () => {
    const ingredientItems: DishIngredientItemInput[] = recipeRows
      .filter((r) => r.itemId && r.quantity > 0)
      .map((r) => ({
        ingredient: r.type === 'ingredient' ? r.itemId : undefined,
        semiFinishedProduct: r.type === 'semiFinishedProduct' ? r.itemId : undefined,
        quantity: r.quantity,
      }));

    handleSubmit(formData, ingredientItems);
  };

  if (error) {
    return (
      <Box>
        <AdminPageHeader title="Керування стравами" />
        <Alert severity="error">Помилка завантаження даних: { error.message }</Alert>
      </Box>
    );
  }

  return (
    <Box>
      <AdminPageHeader
        title="Керування стравами"
        onAdd={ handleOpenCreate }
        addLabel="Додати страву"
      />

      <AdminFilterBar
        searchValue={ searchTerm }
        onSearchChange={ setSearchTerm }
        searchPlaceholder="Пошук за назвою або описом..."
        filters={
          [
            {
              name: 'menu',
              label: 'Меню',
              value: menuFilter,
              options: menuOptions,
              onChange: setMenuFilter,
            },
            {
              name: 'status',
              label: 'Статус',
              value: statusFilter,
              options: statusFilterOptions,
              onChange: (v) => setStatusFilter(v as DishStatus | 'ALL'),
            },
          ]
        }
      />

      <AdminDataTable
        columns={ columns }
        data={ filteredDishes }
        loading={ loading }
        onView={
          async (dish) => {
            setViewDish(dish);
            const fetchedIngredients = await fetchDishIngredients(dish._id);
            setViewIngredients(fetchedIngredients || []);
          }
        }
        onEdit={ handleOpenEdit }
        onDelete={ handleOpenDelete }
        emptyMessage="Страв не знайдено"
      />

      <Dialog open={ isFormOpen } onClose={ handleCloseForm } maxWidth="md" fullWidth>
        <DialogTitle sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }>
          { selectedDish ? 'Редагувати страву' : 'Додати страву' }
          <IconButton onClick={ handleCloseForm } size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={ 2 }>
            <Grid size={ { xs: 12, sm: 6 } }>
              <TextField
                fullWidth
                label="Назва страви"
                value={ formData.title }
                onChange={ (e) => setFormData({ ...formData, title: e.target.value }) }
                required
              />
            </Grid>
            <Grid size={ { xs: 12, sm: 6 } }>
              <TextField
                fullWidth
                label="Ціна (грн)"
                type="number"
                value={ formData.price }
                onChange={ (e) => setFormData({ ...formData, price: Number(e.target.value) }) }
                required
                slotProps={ { htmlInput: { min: 0, step: 0.01 } } }
              />
            </Grid>
            <Grid size={ { xs: 12, sm: 6 } }>
              <FormControl fullWidth required>
                <InputLabel>Меню</InputLabel>
                <Select
                  value={ formData.menu }
                  label="Меню"
                  onChange={ (e) => setFormData({ ...formData, menu: e.target.value }) }
                >
                  {
                    menus.map((menu) => (
                      <MenuItem key={ menu._id } value={ menu._id }>{ menu.title }</MenuItem>
                    ))
                  }
                </Select>
              </FormControl>
            </Grid>
            <Grid size={ { xs: 12, sm: 6 } }>
              <FormControl fullWidth required>
                <InputLabel>Статус</InputLabel>
                <Select
                  value={ formData.status }
                  label="Статус"
                  onChange={ (e) => setFormData({ ...formData, status: e.target.value as DishStatus }) }
                >
                  {
                    Object.entries(statusLabels).map(([value, label]) => (
                      <MenuItem key={ value } value={ value }>{ label }</MenuItem>
                    ))
                  }
                </Select>
              </FormControl>
            </Grid>
            <Grid size={ { xs: 12 } }>
              <TextField
                fullWidth
                label="Опис"
                value={ formData.description }
                onChange={ (e) => setFormData({ ...formData, description: e.target.value }) }
                multiline
                rows={ 2 }
                required
              />
            </Grid>
            <Grid size={ { xs: 12 } }>
              <TextField
                fullWidth
                label="URL фото"
                value={ formData.photo }
                onChange={ (e) => setFormData({ ...formData, photo: e.target.value }) }
                placeholder="https://example.com/image.jpg"
              />
              {
                formData.photo && (
                  <Box sx={ { mt: 1, display: 'flex', justifyContent: 'center' } }>
                    <Box
                      component="img"
                      src={ formData.photo }
                      alt="Прев'ю фото"
                      sx={
                        {
                          maxWidth: 200,
                          maxHeight: 150,
                          objectFit: 'cover',
                          borderRadius: 1,
                          border: '1px solid #e2e8f0',
                        }
                      }
                      onError={ (e) => { (e.target as HTMLImageElement).style.display = 'none'; } }
                    />
                  </Box>
                )
              }
            </Grid>

            <Grid size={ { xs: 12 } }>
              <Box sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, mt: 2 } }>
                <Typography variant="subtitle1" fontWeight={ 600 }>
                  Склад страви (інгредієнти/напівфабрикати)
                </Typography>
                <Button
                  startIcon={ <AddIcon /> }
                  onClick={ handleAddRecipeRow }
                  size="small"
                >
                  Додати компонент
                </Button>
              </Box>

              {
                recipeRows.length === 0 && (
                  <Typography variant="body2" color="text.secondary" sx={ { mb: 2 } }>
                    Додайте компоненти для відстеження наявності інгредієнтів
                  </Typography>
                )
              }

              {
                recipeRows.map((row, index) => (
                  <Box key={ index } sx={ { display: 'flex', gap: 2, mb: 1.5, alignItems: 'center' } }>
                    <ToggleButtonGroup
                      value={ row.type }
                      exclusive
                      onChange={ (_, newType) => newType && handleRecipeChange(index, 'type', newType) }
                      size="small"
                    >
                      <ToggleButton value="ingredient">Інгредієнт</ToggleButton>
                      <ToggleButton value="semiFinishedProduct">Напівфабрикат</ToggleButton>
                    </ToggleButtonGroup>

                    {
                      row.type === 'ingredient' ? (
                        <Autocomplete
                          sx={ { flex: 2 } }
                          options={ ingredients }
                          getOptionLabel={ (ing: Ingredient) => `${ing.title} (${unitLabels[ing.unit]})` }
                          value={ getIngredientById(row.itemId) || null }
                          onChange={ (_, newValue) => handleRecipeChange(index, 'itemId', newValue?._id || '') }
                          renderInput={ (params) => <TextField { ...params } label="Інгредієнт" size="small" /> }
                          isOptionEqualToValue={ (option, value) => option._id === value._id }
                        />
                      ) : (
                        <Autocomplete
                          sx={ { flex: 2 } }
                          options={ semiFinishedProducts }
                          getOptionLabel={ (sfp: SemiFinishedProduct) => `${sfp.title} (${unitLabels[sfp.unit]})` }
                          value={ getSfpById(row.itemId) || null }
                          onChange={ (_, newValue) => handleRecipeChange(index, 'itemId', newValue?._id || '') }
                          renderInput={ (params) => <TextField { ...params } label="Напівфабрикат" size="small" /> }
                          isOptionEqualToValue={ (option, value) => option._id === value._id }
                        />
                      )
                    }

                    <TextField
                      sx={ { width: 120 } }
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
            disabled={ isSubmitting || !formData.title || !formData.menu }
          >
            { isSubmitting ? 'Збереження...' : (selectedDish ? 'Зберегти' : 'Створити') }
          </Button>
        </DialogActions>
      </Dialog>

      <AdminDeleteDialog
        open={ isDeleteOpen }
        onClose={ handleCloseDelete }
        onConfirm={ handleDelete }
        title="Видалити страву?"
        message={ `Ви впевнені, що хочете видалити страву "${selectedDish?.title}"?` }
        loading={ isDeleting }
      />

      <Dialog
        open={ !!viewDish }
        onClose={ () => { setViewDish(null); setViewIngredients([]); } }
        maxWidth="sm"
        fullWidth
        PaperProps={ { sx: { borderRadius: 3 } } }
      >
        <DialogTitle sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }>
          <Typography variant="h6" fontWeight={ 600 }>{ viewDish?.title }</Typography>
          <IconButton onClick={ () => { setViewDish(null); setViewIngredients([]); } } size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {
            viewDish && (
              <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2 } }>
                {
                  viewDish.photo && (
                    <Box sx={ { display: 'flex', justifyContent: 'center' } }>
                      <Box
                        component="img"
                        src={ viewDish.photo }
                        alt={ viewDish.title }
                        sx={
                          {
                            maxWidth: '100%',
                            maxHeight: 200,
                            objectFit: 'cover',
                            borderRadius: 2,
                          }
                        }
                      />
                    </Box>
                  )
                }

                <Box sx={ { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 } }>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Меню</Typography>
                    <Typography fontWeight={ 500 }>{ viewDish.menu?.title || '-' }</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Статус</Typography>
                    <Box sx={ { mt: 0.5 } }>
                      <Chip
                        label={ statusLabels[viewDish.status] }
                        color={ statusColors[viewDish.status] }
                        size="small"
                      />
                    </Box>
                  </Box>
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary">Ціна</Typography>
                  <Typography fontWeight={ 500 } color="success.main">
                    { viewDish.price.toFixed(2) } грн
                  </Typography>
                </Box>

                {
                  viewDish.description && (
                    <Box>
                      <Typography variant="caption" color="text.secondary">Опис</Typography>
                      <Typography>{ viewDish.description }</Typography>
                    </Box>
                  )
                }

                <Divider />

                {
                  viewIngredients.length > 0 && (
                    <Box>
                      <Typography variant="caption" color="text.secondary">Склад страви</Typography>
                      <Box sx={ { mt: 1 } }>
                        {
                          viewIngredients.map((di, index) => {
                            const item = di.ingredient || di.semiFinishedProduct;
                            const itemTitle = item?.title || 'Невідомо';
                            const itemUnit = item?.unit ? unitLabels[item.unit as IngredientUnit] : '';
                            const costPerUnit = di.ingredient?.costPerUnit || di.semiFinishedProduct?.costPerUnit || 0;
                            const lineCost = di.quantity * costPerUnit;

                            return (
                              <Box
                                key={ index }
                                sx={
                                  {
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    py: 0.5,
                                    borderBottom: '1px solid #f0f0f0',
                                  }
                                }
                              >
                                <Box>
                                  <Typography variant="body2">
                                    { itemTitle }
                                    {
                                      di.semiFinishedProduct && (
                                        <Chip label="напівфабрикат" size="small" sx={ { ml: 1, height: 18, fontSize: 10 } } />
                                      )
                                    }
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary">
                                    { di.quantity } { itemUnit }
                                    { costPerUnit > 0 && ` × ${costPerUnit.toFixed(2)} грн` }
                                  </Typography>
                                </Box>
                                {
                                  costPerUnit > 0 && (
                                    <Typography variant="body2" fontWeight={ 500 }>
                                      { lineCost.toFixed(2) } грн
                                    </Typography>
                                  )
                                }
                              </Box>
                            );
                          })
                        }
                        <Box sx={ { display: 'flex', justifyContent: 'space-between', mt: 1, pt: 1, borderTop: '2px solid #e0e0e0' } }>
                          <Typography variant="body2" fontWeight={ 600 }>Собівартість:</Typography>
                          <Typography variant="body2" fontWeight={ 600 } color="error.main">
                            {
                              viewIngredients.reduce((sum, di) => {
                                const costPerUnit = di.ingredient?.costPerUnit || di.semiFinishedProduct?.costPerUnit || 0;
                                return sum + (di.quantity * costPerUnit);
                              }, 0).toFixed(2)
                            } грн
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  )
                }

                {
                  viewIngredients.length === 0 && (
                    <Box>
                      <Typography variant="caption" color="text.secondary">Склад страви</Typography>
                      <Typography variant="body2" color="warning.main">
                        Інгредієнти не вказані
                      </Typography>
                    </Box>
                  )
                }

                <Divider />

                <Box>
                  <Typography variant="caption" color="text.secondary">Створено</Typography>
                  <Typography fontWeight={ 500 }>
                    { new Date(viewDish.created).toLocaleDateString('uk-UA') }
                  </Typography>
                </Box>
              </Box>
            )
          }
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default DishManagement;
