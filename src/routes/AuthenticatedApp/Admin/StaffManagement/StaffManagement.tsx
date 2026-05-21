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
import { Staff, StaffPosition, StaffStatus, Gender, SalaryType } from '../../../../generated/zesty.types.ts';
import {
  useStaffManagementData,
  useStaffManagementFilters,
  useStaffManagementHandlers,
} from './StaffManagement.hooks.ts';

const positionLabels: Record<StaffPosition, string> = {
  [StaffPosition.WAITER]: 'Офіціант',
  [StaffPosition.COOK]: 'Кухар',
  [StaffPosition.ADMIN]: 'Адміністратор',
  [StaffPosition.BARTENDER]: 'Бармен',
};

const statusLabels: Record<StaffStatus, string> = {
  [StaffStatus.ACTIVE]: 'Активний',
  [StaffStatus.OUT_OF_OFFICE]: 'Відсутній',
  [StaffStatus.SUSPENDED]: 'Призупинено',
  [StaffStatus.TERMINATED]: 'Звільнено',
};

const statusColors: Record<StaffStatus, 'success' | 'warning' | 'error' | 'default'> = {
  [StaffStatus.ACTIVE]: 'success',
  [StaffStatus.OUT_OF_OFFICE]: 'warning',
  [StaffStatus.SUSPENDED]: 'error',
  [StaffStatus.TERMINATED]: 'default',
};

const genderLabels: Record<Gender, string> = {
  [Gender.MALE]: 'Чоловік',
  [Gender.FEMALE]: 'Жінка',
};

const salaryTypeLabels: Record<SalaryType, string> = {
  [SalaryType.HOURLY]: 'Погодинна',
  [SalaryType.MONTHLY]: 'Щомісячна',
  [SalaryType.SHIFT_BASED]: 'За зміну',
};

const columns: Column<Staff>[] = [
  {
    id: 'fullName',
    label: 'Ім\'я',
    minWidth: 180,
    format: (_, row) => `${row.firstName} ${row.lastName}`,
  },
  {
    id: 'position',
    label: 'Посада',
    minWidth: 120,
    format: (value) => positionLabels[value as StaffPosition] || String(value),
  },
  { id: 'phoneNumber', label: 'Телефон', minWidth: 140 },
  {
    id: 'baseSalary',
    label: 'Зарплата',
    minWidth: 120,
    format: (value, row) => {
      if (!value) return '-';
      const typeLabel = row.salaryType ? salaryTypeLabels[row.salaryType as SalaryType] : '';
      return `${Number(value).toFixed(2)} грн${typeLabel ? ` (${typeLabel})` : ''}`;
    },
  },
  {
    id: 'status',
    label: 'Статус',
    minWidth: 130,
    format: (value) => (
      <Chip
        label={ statusLabels[value as StaffStatus] }
        color={ statusColors[value as StaffStatus] }
        size="small"
      />
    ),
  },
];

const formFields: FormField[] = [
  { name: 'firstName', label: 'Ім\'я', type: 'text', required: true },
  { name: 'lastName', label: 'Прізвище', type: 'text', required: true },
  {
    name: 'gender',
    label: 'Стать',
    type: 'select',
    required: true,
    options: Object.entries(genderLabels).map(([value, label]) => ({ value, label })),
  },
  { name: 'phoneNumber', label: 'Телефон', type: 'text', required: true },
  { name: 'address', label: 'Адреса', type: 'text', required: true },
  {
    name: 'position',
    label: 'Посада',
    type: 'select',
    required: true,
    options: Object.entries(positionLabels).map(([value, label]) => ({ value, label })),
  },
  {
    name: 'status',
    label: 'Статус',
    type: 'select',
    required: true,
    options: Object.entries(statusLabels).map(([value, label]) => ({ value, label })),
  },
  { name: 'baseSalary', label: 'Базова зарплата (грн)', type: 'number' },
  {
    name: 'salaryType',
    label: 'Тип зарплати',
    type: 'select',
    options: [
      { value: '', label: 'Не вказано' },
      ...Object.entries(salaryTypeLabels).map(([value, label]) => ({ value, label })),
    ],
  },
  { name: 'bankAccount', label: 'Номер рахунку', type: 'text' },
  { name: 'bankName', label: 'Назва банку', type: 'text' },
  { name: 'photo', label: 'URL фото (опціонально)', type: 'text' },
];

const positionFilterOptions = [
  { value: 'ALL', label: 'Всі посади' },
  ...Object.entries(positionLabels).map(([value, label]) => ({ value, label })),
];

const statusFilterOptions = [
  { value: 'ALL', label: 'Всі статуси' },
  ...Object.entries(statusLabels).map(([value, label]) => ({ value, label })),
];

const StaffManagement = () => {
  const { staff, meta, loading, error, refetch, setPage } = useStaffManagementData();

  const {
    isFormOpen,
    isDeleteOpen,
    selectedStaff,
    searchTerm,
    positionFilter,
    statusFilter,
    setSearchTerm,
    setPositionFilter,
    setStatusFilter,
    handleOpenCreate,
    handleOpenEdit,
    handleOpenDelete,
    handleCloseForm,
    handleCloseDelete,
    handleSubmit,
    handleDelete,
    isSubmitting,
    isDeleting,
  } = useStaffManagementHandlers(refetch);

  const { filteredStaff } = useStaffManagementFilters(
    staff,
    searchTerm,
    positionFilter,
    statusFilter,
    meta,
  );

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  if (error) {
    return (
      <Box>
        <AdminPageHeader title="Керування персоналом" />
        <Alert severity="error">Помилка завантаження даних: { error.message }</Alert>
      </Box>
    );
  }

  const initialValues = selectedStaff
    ? {
      firstName: selectedStaff.firstName,
      lastName: selectedStaff.lastName,
      gender: selectedStaff.gender,
      phoneNumber: selectedStaff.phoneNumber,
      address: selectedStaff.address,
      position: selectedStaff.position,
      status: selectedStaff.status,
      baseSalary: selectedStaff.baseSalary || '',
      salaryType: selectedStaff.salaryType || '',
      bankAccount: selectedStaff.bankAccount || '',
      bankName: selectedStaff.bankName || '',
      photo: selectedStaff.photo || '',
    }
    : {
      firstName: '',
      lastName: '',
      gender: Gender.MALE,
      phoneNumber: '',
      address: '',
      position: StaffPosition.WAITER,
      status: StaffStatus.ACTIVE,
      baseSalary: '',
      salaryType: '',
      bankAccount: '',
      bankName: '',
      photo: '',
    };

  return (
    <Box>
      <AdminPageHeader
        title="Керування персоналом"
        onAdd={ handleOpenCreate }
        addLabel="Додати співробітника"
      />

      <AdminFilterBar
        searchValue={ searchTerm }
        onSearchChange={ setSearchTerm }
        searchPlaceholder="Пошук за ім'ям або телефоном..."
        filters={
          [
            {
              name: 'position',
              label: 'Посада',
              value: positionFilter,
              options: positionFilterOptions,
              onChange: (v) => setPositionFilter(v as StaffPosition | 'ALL'),
            },
            {
              name: 'status',
              label: 'Статус',
              value: statusFilter,
              options: statusFilterOptions,
              onChange: (v) => setStatusFilter(v as StaffStatus | 'ALL'),
            },
          ]
        }
      />

      <AdminDataTable
        columns={ columns }
        data={ filteredStaff }
        loading={ loading }
        onEdit={ handleOpenEdit }
        onDelete={ handleOpenDelete }
        emptyMessage="Співробітників не знайдено"
        pagination={
          meta ? {
            meta,
            onPageChange: handlePageChange,
          } : undefined
        }
      />

      <AdminFormModal
        open={ isFormOpen }
        onClose={ handleCloseForm }
        title={ selectedStaff ? 'Редагувати співробітника' : 'Додати співробітника' }
        fields={ formFields }
        initialValues={ initialValues }
        onSubmit={ handleSubmit }
        loading={ isSubmitting }
        submitLabel={ selectedStaff ? 'Зберегти' : 'Створити' }
      />

      <AdminDeleteDialog
        open={ isDeleteOpen }
        onClose={ handleCloseDelete }
        onConfirm={ handleDelete }
        title="Видалити співробітника?"
        message={ `Ви впевнені, що хочете видалити ${selectedStaff?.firstName} ${selectedStaff?.lastName}?` }
        loading={ isDeleting }
      />
    </Box>
  );
};

export default StaffManagement;
