import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import {
  AdminDataTable,
  AdminDeleteDialog,
  AdminFilterBar,
  AdminFormModal,
  AdminPageHeader,
  Column,
  FormField,
} from '../../../../components/Admin/common';
import { Dish, DishStatus } from '../../../../generated/zesty.types.ts';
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

const DishManagement = () => {
  const { dishes, menus, loading, error } = useDishManagementData();

  const {
    isFormOpen,
    isDeleteOpen,
    selectedDish,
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
    isSubmitting,
    isDeleting,
  } = useDishManagementHandlers(menus, () => window.location.reload());

  const { filteredDishes } = useDishManagementFilters(
    dishes,
    searchTerm,
    statusFilter,
    menuFilter,
  );

  if (error) {
    return (
      <Box>
        <AdminPageHeader title="Керування стравами" />
        <Alert severity="error">Помилка завантаження даних: { error.message }</Alert>
      </Box>
    );
  }

  const formFields: FormField[] = [
    { name: 'title', label: 'Назва страви', type: 'text', required: true },
    { name: 'description', label: 'Опис', type: 'textarea', required: true },
    { name: 'price', label: 'Ціна (грн)', type: 'number', required: true, min: 0 },
    {
      name: 'menu',
      label: 'Меню',
      type: 'select',
      required: true,
      options: menus.map((menu) => ({ value: menu._id, label: menu.title })),
    },
    {
      name: 'status',
      label: 'Статус',
      type: 'select',
      required: true,
      options: Object.entries(statusLabels).map(([value, label]) => ({ value, label })),
    },
    { name: 'photo', label: 'Фото страви', type: 'image', folder: 'dishes' },
  ];

  const initialValues = selectedDish
    ? {
      title: selectedDish.title,
      description: selectedDish.description || '',
      price: selectedDish.price,
      menu: selectedDish.menu?._id || '',
      status: selectedDish.status,
      photo: selectedDish.photo || '',
    }
    : {
      title: '',
      description: '',
      price: 0,
      menu: menus[0]?._id || '',
      status: DishStatus.AVAILABLE,
      photo: '',
    };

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
        onEdit={ handleOpenEdit }
        onDelete={ handleOpenDelete }
        emptyMessage="Страв не знайдено"
      />

      <AdminFormModal
        open={ isFormOpen }
        onClose={ handleCloseForm }
        title={ selectedDish ? 'Редагувати страву' : 'Додати страву' }
        fields={ formFields }
        initialValues={ initialValues }
        onSubmit={ handleSubmit }
        loading={ isSubmitting }
        submitLabel={ selectedDish ? 'Зберегти' : 'Створити' }
      />

      <AdminDeleteDialog
        open={ isDeleteOpen }
        onClose={ handleCloseDelete }
        onConfirm={ handleDelete }
        title="Видалити страву?"
        message={ `Ви впевнені, що хочете видалити страву "${selectedDish?.title}"?` }
        loading={ isDeleting }
      />
    </Box>
  );
};

export default DishManagement;
