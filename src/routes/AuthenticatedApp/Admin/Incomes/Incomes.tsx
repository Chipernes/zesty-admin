import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CategoryIcon from '@mui/icons-material/Category';
import CloseIcon from '@mui/icons-material/Close';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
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
import { Income, IncomeCategory } from '../../../../generated/zesty.types.ts';
import {
  useIncomesData,
  useIncomesFilters,
  useIncomesHandlers,
} from './Incomes.hooks.ts';

const categoryLabels: Record<IncomeCategory, string> = {
  [IncomeCategory.SALES]: 'Продажі',
  [IncomeCategory.CATERING]: 'Кейтеринг',
  [IncomeCategory.EVENTS]: 'Заходи',
  [IncomeCategory.OTHER]: 'Інше',
};

const categoryColors: Record<IncomeCategory, 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'default'> = {
  [IncomeCategory.SALES]: 'success',
  [IncomeCategory.CATERING]: 'info',
  [IncomeCategory.EVENTS]: 'warning',
  [IncomeCategory.OTHER]: 'default',
};

const columns: Column<Income>[] = [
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
        label={ categoryLabels[value as IncomeCategory] }
        color={ categoryColors[value as IncomeCategory] }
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
  { id: 'source', label: 'Джерело', minWidth: 150 },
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
  { name: 'source', label: 'Джерело', type: 'text' },
  { name: 'referenceNumber', label: 'Номер чеку', type: 'text' },
];

const categoryFilterOptions = [
  { value: 'ALL', label: 'Всі категорії' },
  ...Object.entries(categoryLabels).map(([value, label]) => ({ value, label })),
];

const Incomes = () => {
  const [categoryFilter, setCategoryFilter] = useState<IncomeCategory | 'ALL'>('ALL');
  const [viewIncome, setViewIncome] = useState<Income | null>(null);

  const { incomes, meta, stats: serverStats, loading, error, refetch, setPage } = useIncomesData(categoryFilter);

  const {
    isFormOpen,
    isDeleteOpen,
    selectedIncome,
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
  } = useIncomesHandlers(refetch);

  const { filteredIncomes, stats } = useIncomesFilters(
    incomes,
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
        <AdminPageHeader title="Облік доходів" />
        <Alert severity="error">Помилка завантаження даних: { error.message }</Alert>
      </Box>
    );
  }

  const initialValues = selectedIncome
    ? {
      category: selectedIncome.category,
      amount: selectedIncome.amount,
      description: selectedIncome.description,
      date: new Date(selectedIncome.date).toISOString().split('T')[0],
      source: selectedIncome.source || '',
      referenceNumber: selectedIncome.referenceNumber || '',
    }
    : {
      category: IncomeCategory.SALES,
      amount: 0,
      description: '',
      date: new Date().toISOString().split('T')[0],
      source: '',
      referenceNumber: '',
    };

  return (
    <Box>
      <AdminPageHeader
        title="Облік доходів"
        onAdd={ handleOpenCreate }
        addLabel="Додати дохід"
      />

      <Grid container spacing={ 3 } sx={ { mb: 3 } }>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Дохід за місяць"
            value={ `${stats.thisMonthTotal.toFixed(2)} грн` }
            icon={ <CalendarMonthIcon /> }
            color="success"
          />
        </Grid>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Найбільша категорія"
            value={ stats.topCategory }
            icon={ <CategoryIcon /> }
            color="primary"
          />
        </Grid>
        <Grid size={ { xs: 12, sm: 6, md: 4 } }>
          <AdminStatsCard
            title="Всього записів"
            value={ stats.incomesCount }
            icon={ <TrendingUpIcon /> }
            color="warning"
          />
        </Grid>
      </Grid>

      <AdminFilterBar
        searchValue={ searchTerm }
        onSearchChange={ setSearchTerm }
        searchPlaceholder="Пошук за описом або джерелом..."
        filters={
          [
            {
              name: 'category',
              label: 'Категорія',
              value: categoryFilter,
              options: categoryFilterOptions,
              onChange: (v) => setCategoryFilter(v as IncomeCategory | 'ALL'),
            },
          ]
        }
      />

      <AdminDataTable
        columns={ columns }
        data={ filteredIncomes }
        loading={ loading }
        onView={ setViewIncome }
        onEdit={ handleOpenEdit }
        onDelete={ handleOpenDelete }
        emptyMessage="Доходів не знайдено"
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
        title={ selectedIncome ? 'Редагувати дохід' : 'Додати дохід' }
        fields={ formFields }
        initialValues={ initialValues }
        onSubmit={ handleSubmit }
        loading={ isSubmitting }
        submitLabel={ selectedIncome ? 'Зберегти' : 'Створити' }
      />

      <AdminDeleteDialog
        open={ isDeleteOpen }
        onClose={ handleCloseDelete }
        onConfirm={ handleDelete }
        title="Видалити дохід?"
        message={ `Ви впевнені, що хочете видалити дохід "${selectedIncome?.description}"?` }
        loading={ isDeleting }
      />

      <Dialog
        open={ !!viewIncome }
        onClose={ () => setViewIncome(null) }
        maxWidth="sm"
        fullWidth
        PaperProps={ { sx: { borderRadius: 3 } } }
      >
        <DialogTitle sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }>
          <Typography variant="h6" fontWeight={ 600 }>Деталі доходу</Typography>
          <IconButton onClick={ () => setViewIncome(null) } size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {
            viewIncome && (
              <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2 } }>
                <Box sx={ { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 } }>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Категорія</Typography>
                    <Box sx={ { mt: 0.5 } }>
                      <Chip
                        label={ categoryLabels[viewIncome.category] }
                        color={ categoryColors[viewIncome.category] }
                        size="small"
                      />
                    </Box>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Дата</Typography>
                    <Typography fontWeight={ 500 }>
                      { new Date(viewIncome.date).toLocaleDateString('uk-UA') }
                    </Typography>
                  </Box>
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary">Опис</Typography>
                  <Typography fontWeight={ 500 }>{ viewIncome.description }</Typography>
                </Box>

                <Box sx={ { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 } }>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Сума</Typography>
                    <Typography fontWeight={ 500 } color="success.main">
                      { viewIncome.amount.toFixed(2) } грн
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Джерело</Typography>
                    <Typography fontWeight={ 500 }>{ viewIncome.source || '-' }</Typography>
                  </Box>
                </Box>

                {
                  viewIncome.referenceNumber && (
                    <Box>
                      <Typography variant="caption" color="text.secondary">Номер чеку</Typography>
                      <Typography fontWeight={ 500 }>{ viewIncome.referenceNumber }</Typography>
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

export default Incomes;
