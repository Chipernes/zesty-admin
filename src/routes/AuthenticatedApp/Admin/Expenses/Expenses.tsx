import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CategoryIcon from '@mui/icons-material/Category';
import CloseIcon from '@mui/icons-material/Close';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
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
import { Expense, ExpenseCategory } from '../../../../generated/zesty.types.ts';
import {
  useExpensesData,
  useExpensesFilters,
  useExpensesHandlers,
} from './Expenses.hooks.ts';

const categoryLabels: Record<ExpenseCategory, string> = {
  [ExpenseCategory.RENT]: 'Оренда',
  [ExpenseCategory.UTILITIES]: 'Комунальні',
  [ExpenseCategory.INGREDIENTS]: 'Продукти',
  [ExpenseCategory.MARKETING]: 'Маркетинг',
  [ExpenseCategory.EQUIPMENT_MAINTENANCE]: 'Обладнання',
  [ExpenseCategory.SALARIES]: 'Зарплати',
  [ExpenseCategory.OTHER]: 'Інше',
};

const categoryColors: Record<ExpenseCategory, 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'default'> = {
  [ExpenseCategory.RENT]: 'primary',
  [ExpenseCategory.UTILITIES]: 'info',
  [ExpenseCategory.INGREDIENTS]: 'success',
  [ExpenseCategory.MARKETING]: 'warning',
  [ExpenseCategory.EQUIPMENT_MAINTENANCE]: 'secondary',
  [ExpenseCategory.SALARIES]: 'error',
  [ExpenseCategory.OTHER]: 'default',
};

const columns: Column<Expense>[] = [
  {
    id: 'date',
    label: 'Дата',
    minWidth: 120,
    format: (value) => new Date(value as string).toLocaleDateString('uk-UA'),
  },
  {
    id: 'category',
    label: 'Категорія',
    minWidth: 140,
    format: (value) => (
      <Chip
        label={ categoryLabels[value as ExpenseCategory] }
        color={ categoryColors[value as ExpenseCategory] }
        size="small"
      />
    ),
  },
  { id: 'description', label: 'Опис', minWidth: 200 },
  {
    id: 'amount',
    label: 'Сума',
    minWidth: 120,
    format: (value) => `${Number(value).toFixed(2)} грн`,
  },
  { id: 'supplier', label: 'Постачальник', minWidth: 150 },
];

const formFields: FormField[] = [
  {
    name: 'category',
    label: 'Категорія',
    type: 'select',
    required: true,
    options: Object.entries(categoryLabels).map(([value, label]) => ({ value, label })),
  },
  { name: 'amount', label: 'Сума (грн)', type: 'number', required: true },
  { name: 'description', label: 'Опис', type: 'text', required: true },
  { name: 'date', label: 'Дата', type: 'date', required: true },
  { name: 'supplier', label: 'Постачальник', type: 'text' },
  { name: 'invoiceNumber', label: 'Номер накладної', type: 'text' },
];

const categoryFilterOptions = [
  { value: 'ALL', label: 'Всі категорії' },
  ...Object.entries(categoryLabels).map(([value, label]) => ({ value, label })),
];

const Expenses = () => {
  const [categoryFilter, setCategoryFilter] = useState<ExpenseCategory | 'ALL'>('ALL');
  const [viewExpense, setViewExpense] = useState<Expense | null>(null);

  const { expenses, meta, stats: serverStats, loading, error, refetch, setPage } = useExpensesData(categoryFilter);

  const {
    isFormOpen,
    isDeleteOpen,
    selectedExpense,
    searchTerm,
    setSearchTerm,
    handleOpenCreate,
    handleOpenEdit,
    handleOpenDelete,
    handleCloseForm,
    handleCloseDelete,
    handleSubmit,
    handleDelete,
    isSubmitting,
    isDeleting,
  } = useExpensesHandlers(refetch);

  const { filteredExpenses, stats } = useExpensesFilters(
    expenses,
    searchTerm,
    meta,
    serverStats,
  );

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  if (error) {
    return (
      <Box>
        <AdminPageHeader title="Облік витрат" />
        <Alert severity="error">Помилка завантаження даних: { error.message }</Alert>
      </Box>
    );
  }

  const initialValues = selectedExpense
    ? {
      category: selectedExpense.category,
      amount: selectedExpense.amount,
      description: selectedExpense.description,
      date: new Date(selectedExpense.date).toISOString().split('T')[0],
      supplier: selectedExpense.supplier || '',
      invoiceNumber: selectedExpense.invoiceNumber || '',
    }
    : {
      category: ExpenseCategory.INGREDIENTS,
      amount: 0,
      description: '',
      date: new Date().toISOString().split('T')[0],
      supplier: '',
      invoiceNumber: '',
    };

  return (
    <Box>
      <AdminPageHeader
        title="Облік витрат"
        onAdd={ handleOpenCreate }
        addLabel="Додати витрату"
      />

      <Grid container spacing={ 3 } sx={ { mb: 3 } }>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Витрати за місяць"
            value={ `${stats.thisMonthTotal.toFixed(2)} грн` }
            icon={ <CalendarMonthIcon /> }
            color="error"
          />
        </Grid>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Найбільша категорія"
            value={ stats.topCategory }
            icon={ <CategoryIcon /> }
            color="warning"
          />
        </Grid>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Всього записів"
            value={ stats.expensesCount }
            icon={ <ReceiptLongIcon /> }
            color="primary"
          />
        </Grid>
      </Grid>

      <AdminFilterBar
        searchValue={ searchTerm }
        onSearchChange={ setSearchTerm }
        searchPlaceholder="Пошук за описом або постачальником..."
        filters={
          [
            {
              name: 'category',
              label: 'Категорія',
              value: categoryFilter,
              options: categoryFilterOptions,
              onChange: (v) => setCategoryFilter(v as ExpenseCategory | 'ALL'),
            },
          ]
        }
      />

      <AdminDataTable
        columns={ columns }
        data={ filteredExpenses }
        loading={ loading }
        onView={ setViewExpense }
        onEdit={ handleOpenEdit }
        onDelete={ handleOpenDelete }
        emptyMessage="Витрат не знайдено"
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
        title={ selectedExpense ? 'Редагувати витрату' : 'Додати витрату' }
        fields={ formFields }
        initialValues={ initialValues }
        onSubmit={ handleSubmit }
        loading={ isSubmitting }
        submitLabel={ selectedExpense ? 'Зберегти' : 'Створити' }
      />

      <AdminDeleteDialog
        open={ isDeleteOpen }
        onClose={ handleCloseDelete }
        onConfirm={ handleDelete }
        title="Видалити витрату?"
        message={ `Ви впевнені, що хочете видалити витрату "${selectedExpense?.description}"?` }
        loading={ isDeleting }
      />

      <Dialog
        open={ !!viewExpense }
        onClose={ () => setViewExpense(null) }
        maxWidth="sm"
        fullWidth
        PaperProps={ { sx: { borderRadius: 3 } } }
      >
        <DialogTitle sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }>
          <Typography variant="h6" fontWeight={ 600 }>Деталі витрати</Typography>
          <IconButton onClick={ () => setViewExpense(null) } size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {
            viewExpense && (
              <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2 } }>
                <Box sx={ { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 } }>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Категорія</Typography>
                    <Box sx={ { mt: 0.5 } }>
                      <Chip
                        label={ categoryLabels[viewExpense.category] }
                        color={ categoryColors[viewExpense.category] }
                        size="small"
                      />
                    </Box>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Дата</Typography>
                    <Typography fontWeight={ 500 }>
                      { new Date(viewExpense.date).toLocaleDateString('uk-UA') }
                    </Typography>
                  </Box>
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary">Опис</Typography>
                  <Typography fontWeight={ 500 }>{ viewExpense.description }</Typography>
                </Box>

                <Box sx={ { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 } }>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Сума</Typography>
                    <Typography fontWeight={ 500 } color="error.main">
                      { viewExpense.amount.toFixed(2) } грн
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Постачальник</Typography>
                    <Typography fontWeight={ 500 }>{ viewExpense.supplier || '-' }</Typography>
                  </Box>
                </Box>

                {
                  viewExpense.invoiceNumber && (
                    <Box>
                      <Typography variant="caption" color="text.secondary">Номер накладної</Typography>
                      <Typography fontWeight={ 500 }>{ viewExpense.invoiceNumber }</Typography>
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

export default Expenses;
