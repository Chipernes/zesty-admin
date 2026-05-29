import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CloseIcon from '@mui/icons-material/Close';
import PaymentsIcon from '@mui/icons-material/Payments';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import Alert from '@mui/material/Alert';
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
import { useState, useEffect, useMemo } from 'react';
import {
  AdminDataTable,
  AdminDeleteDialog,
  AdminFilterBar,
  AdminPageHeader,
  AdminStatsCard,
  Column,
} from '../../../../components/Admin/common';
import { SalaryPayment, PaymentStatus, Staff, SalaryType } from '../../../../generated/zesty.types.ts';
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

const salaryTypeLabels: Record<SalaryType, string> = {
  [SalaryType.HOURLY]: 'Погодинна',
  [SalaryType.MONTHLY]: 'Місячна',
  [SalaryType.SHIFT_BASED]: 'За зміну',
};

const Payroll = () => {
  const { salaryPayments, meta, staff, loading, error, refetch, setPage } = usePayrollData();
  const [viewPayment, setViewPayment] = useState<SalaryPayment | null>(null);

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

  const statusFilterOptions = [
    { value: 'ALL', label: 'Всі статуси' },
    ...Object.entries(statusLabels).map(([value, label]) => ({ value, label })),
  ];

  const staffFilterOptions = [
    { value: 'ALL', label: 'Всі співробітники' },
    ...staffOptions,
  ];

  const [formData, setFormData] = useState({
    staffId: '',
    baseAmount: 0,
    bonuses: 0,
    deductions: 0,
    periodStart: '',
    periodEnd: '',
    hoursWorked: 0,
    shiftsWorked: 0,
    notes: '',
  });

  const selectedStaff = useMemo(() => {
    return staff.find((s) => s._id === formData.staffId);
  }, [staff, formData.staffId]);

  useEffect(() => {
    if (isFormOpen) {
      if (selectedPayment) {
        setFormData({
          staffId: (selectedPayment.staff as Staff)?._id || '',
          baseAmount: selectedPayment.baseAmount,
          bonuses: selectedPayment.bonuses || 0,
          deductions: selectedPayment.deductions || 0,
          periodStart: new Date(selectedPayment.periodStart).toISOString().split('T')[0],
          periodEnd: new Date(selectedPayment.periodEnd).toISOString().split('T')[0],
          hoursWorked: selectedPayment.hoursWorked || 0,
          shiftsWorked: selectedPayment.shiftsWorked || 0,
          notes: selectedPayment.notes || '',
        });
      } else {
        setFormData({
          staffId: '',
          baseAmount: 0,
          bonuses: 0,
          deductions: 0,
          periodStart: new Date().toISOString().split('T')[0],
          periodEnd: new Date().toISOString().split('T')[0],
          hoursWorked: 0,
          shiftsWorked: 0,
          notes: '',
        });
      }
    }
  }, [isFormOpen, selectedPayment]);

  useEffect(() => {
    if (selectedStaff?.baseSalary && selectedStaff.salaryType) {
      let calculatedBase = 0;
      if (selectedStaff.salaryType === SalaryType.HOURLY) {
        calculatedBase = selectedStaff.baseSalary * formData.hoursWorked;
      } else if (selectedStaff.salaryType === SalaryType.SHIFT_BASED) {
        calculatedBase = selectedStaff.baseSalary * formData.shiftsWorked;
      } else if (selectedStaff.salaryType === SalaryType.MONTHLY) {
        calculatedBase = selectedStaff.baseSalary;
      }
      setFormData((prev) => ({ ...prev, baseAmount: calculatedBase }));
    }
  }, [selectedStaff, formData.hoursWorked, formData.shiftsWorked]);

  const handleFormSubmit = () => {
    const values = {
      staff: formData.staffId,
      baseAmount: formData.baseAmount,
      bonuses: formData.bonuses,
      deductions: formData.deductions,
      periodStart: formData.periodStart,
      periodEnd: formData.periodEnd,
      hoursWorked: formData.hoursWorked || undefined,
      shiftsWorked: formData.shiftsWorked || undefined,
      notes: formData.notes,
    };
    handleSubmit(values);
  };

  const calculatedTotal = formData.baseAmount + formData.bonuses - formData.deductions;

  if (error) {
    return (
      <Box>
        <AdminPageHeader title="Управління зарплатами" />
        <Alert severity="error">Помилка завантаження даних: { error.message }</Alert>
      </Box>
    );
  }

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
        onView={ setViewPayment }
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

      <Dialog open={ isFormOpen } onClose={ handleCloseForm } maxWidth="md" fullWidth>
        <DialogTitle sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }>
          { selectedPayment ? 'Редагувати виплату' : 'Створити виплату' }
          <IconButton onClick={ handleCloseForm } size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={ 2 }>
            <Grid size={ { xs: 12 } }>
              <FormControl fullWidth required>
                <InputLabel>Співробітник</InputLabel>
                <Select
                  value={ formData.staffId }
                  label="Співробітник"
                  onChange={ (e) => setFormData({ ...formData, staffId: e.target.value }) }
                >
                  {
                    staff.map((s) => (
                      <MenuItem key={ s._id } value={ s._id }>
                        { s.firstName } { s.lastName }
                        {
                          s.salaryType && (
                            <Chip
                              label={ salaryTypeLabels[s.salaryType] }
                              size="small"
                              sx={ { ml: 1 } }
                              color="info"
                            />
                          )
                        }
                      </MenuItem>
                    ))
                  }
                </Select>
              </FormControl>
            </Grid>

            {
              selectedStaff && (
                <Grid size={ { xs: 12 } }>
                  <Alert severity="info" sx={ { py: 0.5 } }>
                    <Typography variant="body2">
                      <strong>Тип зарплати:</strong>
                      { ' ' }
                      { selectedStaff.salaryType ? salaryTypeLabels[selectedStaff.salaryType] : 'Не вказано' }
                      {
                        selectedStaff.baseSalary && (
                          <>
                            { ' ' }| <strong>Ставка:</strong> { selectedStaff.baseSalary.toFixed(2) } грн
                            {
                              selectedStaff.salaryType === SalaryType.HOURLY
                                ? '/год'
                                : selectedStaff.salaryType === SalaryType.SHIFT_BASED
                                  ? '/зміна'
                                  : '/міс'
                            }
                          </>
                        )
                      }
                    </Typography>
                  </Alert>
                </Grid>
              )
            }

            <Grid size={ { xs: 12, sm: 6 } }>
              <TextField
                fullWidth
                label="Початок періоду"
                type="date"
                value={ formData.periodStart }
                onChange={ (e) => setFormData({ ...formData, periodStart: e.target.value }) }
                required
                slotProps={ { inputLabel: { shrink: true } } }
              />
            </Grid>
            <Grid size={ { xs: 12, sm: 6 } }>
              <TextField
                fullWidth
                label="Кінець періоду"
                type="date"
                value={ formData.periodEnd }
                onChange={ (e) => setFormData({ ...formData, periodEnd: e.target.value }) }
                required
                slotProps={ { inputLabel: { shrink: true } } }
              />
            </Grid>

            {
              selectedStaff?.salaryType === SalaryType.HOURLY && (
                <Grid size={ { xs: 12, sm: 6 } }>
                  <TextField
                    fullWidth
                    label="Відпрацьовано годин"
                    type="number"
                    value={ formData.hoursWorked }
                    onChange={ (e) => setFormData({ ...formData, hoursWorked: Number(e.target.value) }) }
                    slotProps={ { htmlInput: { min: 0, step: 0.5 } } }
                  />
                </Grid>
              )
            }

            {
              selectedStaff?.salaryType === SalaryType.SHIFT_BASED && (
                <Grid size={ { xs: 12, sm: 6 } }>
                  <TextField
                    fullWidth
                    label="Відпрацьовано змін"
                    type="number"
                    value={ formData.shiftsWorked }
                    onChange={ (e) => setFormData({ ...formData, shiftsWorked: Number(e.target.value) }) }
                    slotProps={ { htmlInput: { min: 0 } } }
                  />
                </Grid>
              )
            }

            <Grid size={ { xs: 12, sm: 4 } }>
              <TextField
                fullWidth
                label="Базова сума (грн)"
                type="number"
                value={ formData.baseAmount }
                onChange={ (e) => setFormData({ ...formData, baseAmount: Number(e.target.value) }) }
                required
                slotProps={ { htmlInput: { min: 0, step: 0.01 } } }
                helperText={
                  selectedStaff?.salaryType && selectedStaff?.salaryType !== SalaryType.MONTHLY
                    ? 'Авторозрахунок за ставкою'
                    : undefined
                }
              />
            </Grid>
            <Grid size={ { xs: 12, sm: 4 } }>
              <TextField
                fullWidth
                label="Бонуси (грн)"
                type="number"
                value={ formData.bonuses }
                onChange={ (e) => setFormData({ ...formData, bonuses: Number(e.target.value) }) }
                slotProps={ { htmlInput: { min: 0, step: 0.01 } } }
              />
            </Grid>
            <Grid size={ { xs: 12, sm: 4 } }>
              <TextField
                fullWidth
                label="Утримання (грн)"
                type="number"
                value={ formData.deductions }
                onChange={ (e) => setFormData({ ...formData, deductions: Number(e.target.value) }) }
                slotProps={ { htmlInput: { min: 0, step: 0.01 } } }
              />
            </Grid>

            <Grid size={ { xs: 12 } }>
              <Box sx={ { p: 2, bgcolor: 'grey.100', borderRadius: 1 } }>
                <Typography variant="subtitle1" fontWeight={ 600 }>
                  Всього до виплати: { calculatedTotal.toFixed(2) } грн
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  { formData.baseAmount.toFixed(2) } (база)
                  { formData.bonuses > 0 && ` + ${formData.bonuses.toFixed(2)} (бонуси)` }
                  { formData.deductions > 0 && ` - ${formData.deductions.toFixed(2)} (утримання)` }
                </Typography>
              </Box>
            </Grid>

            <Grid size={ { xs: 12 } }>
              <TextField
                fullWidth
                label="Примітки"
                value={ formData.notes }
                onChange={ (e) => setFormData({ ...formData, notes: e.target.value }) }
                multiline
                rows={ 2 }
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={ { p: 2 } }>
          <Button onClick={ handleCloseForm }>Скасувати</Button>
          <Button
            variant="contained"
            onClick={ handleFormSubmit }
            disabled={ isSubmitting || !formData.staffId || !formData.periodStart || !formData.periodEnd }
          >
            { isSubmitting ? 'Збереження...' : (selectedPayment ? 'Зберегти' : 'Створити') }
          </Button>
        </DialogActions>
      </Dialog>

      <AdminDeleteDialog
        open={ isDeleteOpen }
        onClose={ handleCloseDelete }
        onConfirm={ handleDelete }
        title="Видалити виплату?"
        message="Ви впевнені, що хочете видалити цю виплату?"
        loading={ isDeleting }
      />

      <Dialog
        open={ !!viewPayment }
        onClose={ () => setViewPayment(null) }
        maxWidth="sm"
        fullWidth
        PaperProps={ { sx: { borderRadius: 3 } } }
      >
        <DialogTitle sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }>
          <Typography variant="h6" fontWeight={ 600 }>Деталі виплати</Typography>
          <IconButton onClick={ () => setViewPayment(null) } size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {
            viewPayment && (
              <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2 } }>
                <Box sx={ { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 } }>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Співробітник</Typography>
                    <Typography fontWeight={ 500 }>
                      { (viewPayment.staff as Staff)?.firstName } { (viewPayment.staff as Staff)?.lastName }
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Статус</Typography>
                    <Box sx={ { mt: 0.5 } }>
                      <Chip
                        label={ statusLabels[viewPayment.status] }
                        color={ statusColors[viewPayment.status] }
                        size="small"
                      />
                    </Box>
                  </Box>
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary">Період</Typography>
                  <Typography fontWeight={ 500 }>
                    { new Date(viewPayment.periodStart).toLocaleDateString('uk-UA') }
                    { ' - ' }
                    { new Date(viewPayment.periodEnd).toLocaleDateString('uk-UA') }
                  </Typography>
                </Box>

                <Divider />

                <Box sx={ { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 2 } }>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Базова сума</Typography>
                    <Typography fontWeight={ 500 }>{ viewPayment.baseAmount.toFixed(2) } грн</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Бонуси</Typography>
                    <Typography fontWeight={ 500 } color="success.main">
                      { viewPayment.bonuses ? `+${viewPayment.bonuses.toFixed(2)}` : '-' }
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Утримання</Typography>
                    <Typography fontWeight={ 500 } color="error.main">
                      { viewPayment.deductions ? `-${viewPayment.deductions.toFixed(2)}` : '-' }
                    </Typography>
                  </Box>
                </Box>

                <Box sx={ { p: 2, bgcolor: 'grey.100', borderRadius: 1 } }>
                  <Typography variant="subtitle1" fontWeight={ 600 }>
                    Всього: { viewPayment.totalAmount.toFixed(2) } грн
                  </Typography>
                </Box>

                {
                  (viewPayment.hoursWorked || viewPayment.shiftsWorked) && (
                    <Box sx={ { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 } }>
                      {
                        viewPayment.hoursWorked && (
                          <Box>
                            <Typography variant="caption" color="text.secondary">Відпрацьовано годин</Typography>
                            <Typography fontWeight={ 500 }>{ viewPayment.hoursWorked }</Typography>
                          </Box>
                        )
                      }
                      {
                        viewPayment.shiftsWorked && (
                          <Box>
                            <Typography variant="caption" color="text.secondary">Відпрацьовано змін</Typography>
                            <Typography fontWeight={ 500 }>{ viewPayment.shiftsWorked }</Typography>
                          </Box>
                        )
                      }
                    </Box>
                  )
                }

                {
                  viewPayment.notes && (
                    <Box>
                      <Typography variant="caption" color="text.secondary">Примітки</Typography>
                      <Typography>{ viewPayment.notes }</Typography>
                    </Box>
                  )
                }

                {
                  viewPayment.paidAt && (
                    <Box>
                      <Typography variant="caption" color="text.secondary">Дата виплати</Typography>
                      <Typography fontWeight={ 500 }>
                        { new Date(viewPayment.paidAt).toLocaleDateString('uk-UA') }
                      </Typography>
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

export default Payroll;
