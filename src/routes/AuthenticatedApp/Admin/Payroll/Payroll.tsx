import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PaymentsIcon from '@mui/icons-material/Payments';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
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
import { SalaryPayment, PaymentStatus, Staff } from '../../../../generated/zesty.types.ts';
import {
  usePayrollData,
  usePayrollFilters,
  usePayrollHandlers,
} from './Payroll.hooks.ts';

const statusLabels: Record<PaymentStatus, string> = {
  [PaymentStatus.PENDING]: 'Очікує',
  [PaymentStatus.PAID]: 'Виплачено',
  [PaymentStatus.CANCELLED]: 'Скасовано',
};

const statusColors: Record<PaymentStatus, 'warning' | 'success' | 'error'> = {
  [PaymentStatus.PENDING]: 'warning',
  [PaymentStatus.PAID]: 'success',
  [PaymentStatus.CANCELLED]: 'error',
};

const Payroll = () => {
  const { salaryPayments, meta, staff, loading, error, refetch, setPage } = usePayrollData();

  const {
    isFormOpen,
    isDeleteOpen,
    selectedPayment,
    searchTerm,
    statusFilter,
    staffFilter,
    setSearchTerm,
    setStatusFilter,
    setStaffFilter,
    handleOpenCreate,
    handleOpenEdit,
    handleOpenDelete,
    handleCloseForm,
    handleCloseDelete,
    handleSubmit,
    handleDelete,
    handleMarkAsPaid,
    isSubmitting,
    isDeleting,
  } = usePayrollHandlers(refetch);

  const { filteredPayments, stats } = usePayrollFilters(
    salaryPayments,
    searchTerm,
    statusFilter,
    staffFilter,
    meta,
  );

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const columns: Column<SalaryPayment>[] = [
    {
      id: 'staff',
      label: 'Співробітник',
      minWidth: 180,
      format: (value) => {
        const s = value as Staff;
        return s ? `${s.firstName} ${s.lastName}` : '-';
      },
    },
    {
      id: 'periodStart',
      label: 'Період',
      minWidth: 180,
      format: (value, row) => {
        const start = new Date(value as string).toLocaleDateString('uk-UA');
        const end = new Date(row.periodEnd).toLocaleDateString('uk-UA');
        return `${start} - ${end}`;
      },
    },
    {
      id: 'baseAmount',
      label: 'База',
      minWidth: 100,
      format: (value) => `${Number(value).toFixed(2)} грн`,
    },
    {
      id: 'bonuses',
      label: 'Бонуси',
      minWidth: 100,
      format: (value) => (value ? `+${Number(value).toFixed(2)}` : '-'),
    },
    {
      id: 'deductions',
      label: 'Утримання',
      minWidth: 100,
      format: (value) => (value ? `-${Number(value).toFixed(2)}` : '-'),
    },
    {
      id: 'totalAmount',
      label: 'Всього',
      minWidth: 120,
      format: (value) => `${Number(value).toFixed(2)} грн`,
    },
    {
      id: 'status',
      label: 'Статус',
      minWidth: 120,
      format: (value, row) => (
        <Box sx={ { display: 'flex', alignItems: 'center', gap: 1 } }>
          <Chip
            label={ statusLabels[value as PaymentStatus] }
            color={ statusColors[value as PaymentStatus] }
            size="small"
          />
          {
            value === PaymentStatus.PENDING && (
              <Tooltip title="Позначити оплаченою">
                <IconButton
                  size="small"
                  color="success"
                  onClick={
                    (e) => {
                      e.stopPropagation();
                      handleMarkAsPaid(row);
                    }
                  }
                >
                  <CheckCircleIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )
          }
        </Box>
      ),
    },
  ];

  const staffOptions = staff.map((s) => ({
    value: s._id,
    label: `${s.firstName} ${s.lastName}`,
  }));

  const formFields: FormField[] = [
    {
      name: 'staff',
      label: 'Співробітник',
      type: 'select',
      required: true,
      options: staffOptions,
    },
    { name: 'baseAmount', label: 'Базова сума (грн)', type: 'number', required: true },
    { name: 'bonuses', label: 'Бонуси (грн)', type: 'number' },
    { name: 'deductions', label: 'Утримання (грн)', type: 'number' },
    { name: 'periodStart', label: 'Початок періоду', type: 'date', required: true },
    { name: 'periodEnd', label: 'Кінець періоду', type: 'date', required: true },
    { name: 'hoursWorked', label: 'Відпрацьовано годин', type: 'number' },
    { name: 'shiftsWorked', label: 'Відпрацьовано змін', type: 'number' },
    { name: 'notes', label: 'Примітки', type: 'textarea' },
  ];

  const statusFilterOptions = [
    { value: 'ALL', label: 'Всі статуси' },
    ...Object.entries(statusLabels).map(([value, label]) => ({ value, label })),
  ];

  const staffFilterOptions = [
    { value: 'ALL', label: 'Всі співробітники' },
    ...staffOptions,
  ];

  if (error) {
    return (
      <Box>
        <AdminPageHeader title="Управління зарплатами" />
        <Alert severity="error">Помилка завантаження даних: { error.message }</Alert>
      </Box>
    );
  }

  const initialValues = selectedPayment
    ? {
      staff: (selectedPayment.staff as Staff)?._id || '',
      baseAmount: selectedPayment.baseAmount,
      bonuses: selectedPayment.bonuses || 0,
      deductions: selectedPayment.deductions || 0,
      periodStart: new Date(selectedPayment.periodStart).toISOString().split('T')[0],
      periodEnd: new Date(selectedPayment.periodEnd).toISOString().split('T')[0],
      hoursWorked: selectedPayment.hoursWorked || '',
      shiftsWorked: selectedPayment.shiftsWorked || '',
      notes: selectedPayment.notes || '',
    }
    : {
      staff: '',
      baseAmount: 0,
      bonuses: 0,
      deductions: 0,
      periodStart: new Date().toISOString().split('T')[0],
      periodEnd: new Date().toISOString().split('T')[0],
      hoursWorked: '',
      shiftsWorked: '',
      notes: '',
    };

  return (
    <Box>
      <AdminPageHeader
        title="Управління зарплатами"
        onAdd={ handleOpenCreate }
        addLabel="Створити виплату"
      />

      <Grid container spacing={ 3 } sx={ { mb: 3 } }>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Виплачено всього"
            value={ `${stats.totalPaid.toFixed(2)} грн` }
            icon={ <PaymentsIcon /> }
            color="success"
          />
        </Grid>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Очікують виплати"
            value={ `${stats.totalPending.toFixed(2)} грн (${stats.pendingCount})` }
            icon={ <PendingActionsIcon /> }
            color="warning"
          />
        </Grid>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Середня виплата"
            value={ `${stats.averageSalary.toFixed(2)} грн` }
            icon={ <TrendingUpIcon /> }
            color="primary"
          />
        </Grid>
      </Grid>

      <AdminFilterBar
        searchValue={ searchTerm }
        onSearchChange={ setSearchTerm }
        searchPlaceholder="Пошук за ім'ям співробітника..."
        filters={
          [
            {
              name: 'status',
              label: 'Статус',
              value: statusFilter,
              options: statusFilterOptions,
              onChange: (v) => setStatusFilter(v as PaymentStatus | 'ALL'),
            },
            {
              name: 'staff',
              label: 'Співробітник',
              value: staffFilter,
              options: staffFilterOptions,
              onChange: (v) => setStaffFilter(v),
            },
          ]
        }
      />

      <AdminDataTable
        columns={ columns }
        data={ filteredPayments }
        loading={ loading }
        onEdit={ handleOpenEdit }
        onDelete={ handleOpenDelete }
        emptyMessage="Виплат не знайдено"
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
        title={ selectedPayment ? 'Редагувати виплату' : 'Створити виплату' }
        fields={ formFields }
        initialValues={ initialValues }
        onSubmit={ handleSubmit }
        loading={ isSubmitting }
        submitLabel={ selectedPayment ? 'Зберегти' : 'Створити' }
      />

      <AdminDeleteDialog
        open={ isDeleteOpen }
        onClose={ handleCloseDelete }
        onConfirm={ handleDelete }
        title="Видалити виплату?"
        message="Ви впевнені, що хочете видалити цю виплату?"
        loading={ isDeleting }
      />
    </Box>
  );
};

export default Payroll;
