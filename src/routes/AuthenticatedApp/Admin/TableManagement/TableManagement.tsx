import CloseIcon from '@mui/icons-material/Close';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import {
  AdminDataTable,
  AdminDeleteDialog,
  AdminFilterBar,
  AdminFormModal,
  AdminPageHeader,
  Column,
  FormField,
} from '../../../../components/Admin/common';
import { Table, TableSection, TableStatus } from '../../../../generated/zesty.types.ts';
import {
  useTableManagementData,
  useTableManagementFilters,
  useTableManagementHandlers,
} from './TableManagement.hooks.ts';

const sectionLabels: Record<TableSection, string> = {
  [TableSection.MAIN_HALL]: 'Головний зал',
  [TableSection.TERRACE]: 'Тераса',
  [TableSection.VIP]: 'VIP',
  [TableSection.BAR]: 'Бар',
};

const statusLabels: Record<TableStatus, string> = {
  [TableStatus.AVAILABLE]: 'Вільний',
  [TableStatus.RESERVED]: 'Заброньований',
  [TableStatus.OCCUPIED]: 'Зайнятий',
  [TableStatus.OUT_OF_SERVICE]: 'Не обслуговується',
};

const statusColors: Record<TableStatus, 'success' | 'warning' | 'error' | 'default'> = {
  [TableStatus.AVAILABLE]: 'success',
  [TableStatus.RESERVED]: 'warning',
  [TableStatus.OCCUPIED]: 'error',
  [TableStatus.OUT_OF_SERVICE]: 'default',
};

const columns: Column<Table>[] = [
  { id: 'number', label: 'Номер', minWidth: 80 },
  { id: 'name', label: 'Назва', minWidth: 120 },
  {
    id: 'section',
    label: 'Секція',
    minWidth: 120,
    format: (value) => sectionLabels[value as TableSection] || String(value),
  },
  { id: 'capacity', label: 'Місткість', minWidth: 100, align: 'center' },
  {
    id: 'status',
    label: 'Статус',
    minWidth: 140,
    format: (value) => (
      <Chip
        label={ statusLabels[value as TableStatus] }
        color={ statusColors[value as TableStatus] }
        size="small"
      />
    ),
  },
];

const formFields: FormField[] = [
  { name: 'number', label: 'Номер столу', type: 'number', required: true, min: 1 },
  { name: 'name', label: 'Назва (опціонально)', type: 'text' },
  {
    name: 'section',
    label: 'Секція',
    type: 'select',
    required: true,
    options: Object.entries(sectionLabels).map(([value, label]) => ({ value, label })),
  },
  { name: 'capacity', label: 'Місткість', type: 'number', required: true, min: 1, max: 20 },
  {
    name: 'status',
    label: 'Статус',
    type: 'select',
    required: true,
    options: Object.entries(statusLabels).map(([value, label]) => ({ value, label })),
  },
];

const sectionFilterOptions = [
  { value: 'ALL', label: 'Всі секції' },
  ...Object.entries(sectionLabels).map(([value, label]) => ({ value, label })),
];

const statusFilterOptions = [
  { value: 'ALL', label: 'Всі статуси' },
  ...Object.entries(statusLabels).map(([value, label]) => ({ value, label })),
];

const TableManagement = () => {
  const { tables, loading, error } = useTableManagementData();
  const [viewTable, setViewTable] = useState<Table | null>(null);

  const {
    isFormOpen,
    isDeleteOpen,
    selectedTable,
    searchTerm,
    sectionFilter,
    statusFilter,
    setSearchTerm,
    setSectionFilter,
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
  } = useTableManagementHandlers(() => window.location.reload());

  const { filteredTables } = useTableManagementFilters(
    tables,
    searchTerm,
    sectionFilter,
    statusFilter,
  );

  if (error) {
    return (
      <Box>
        <AdminPageHeader title="Керування столами" />
        <Alert severity="error">Помилка завантаження даних: { error.message }</Alert>
      </Box>
    );
  }

  const initialValues = selectedTable
    ? {
      number: selectedTable.number,
      name: selectedTable.name || '',
      section: selectedTable.section,
      capacity: selectedTable.capacity,
      status: selectedTable.status,
    }
    : {
      number: '',
      name: '',
      section: TableSection.MAIN_HALL,
      capacity: 4,
      status: TableStatus.AVAILABLE,
    };

  return (
    <Box>
      <AdminPageHeader
        title="Керування столами"
        onAdd={ handleOpenCreate }
        addLabel="Додати стіл"
      />

      <AdminFilterBar
        searchValue={ searchTerm }
        onSearchChange={ setSearchTerm }
        searchPlaceholder="Пошук за номером або назвою..."
        filters={
          [
            {
              name: 'section',
              label: 'Секція',
              value: sectionFilter,
              options: sectionFilterOptions,
              onChange: (v) => setSectionFilter(v as TableSection | 'ALL'),
            },
            {
              name: 'status',
              label: 'Статус',
              value: statusFilter,
              options: statusFilterOptions,
              onChange: (v) => setStatusFilter(v as TableStatus | 'ALL'),
            },
          ]
        }
      />

      <AdminDataTable
        columns={ columns }
        data={ filteredTables }
        loading={ loading }
        onView={ setViewTable }
        onEdit={ handleOpenEdit }
        onDelete={ handleOpenDelete }
        emptyMessage="Столів не знайдено"
      />

      <AdminFormModal
        open={ isFormOpen }
        onClose={ handleCloseForm }
        title={ selectedTable ? 'Редагувати стіл' : 'Додати стіл' }
        fields={ formFields }
        initialValues={ initialValues }
        onSubmit={ handleSubmit }
        loading={ isSubmitting }
        submitLabel={ selectedTable ? 'Зберегти' : 'Створити' }
      />

      <AdminDeleteDialog
        open={ isDeleteOpen }
        onClose={ handleCloseDelete }
        onConfirm={ handleDelete }
        title="Видалити стіл?"
        message={ `Ви впевнені, що хочете видалити стіл №${selectedTable?.number}?` }
        loading={ isDeleting }
      />

      <Dialog
        open={ !!viewTable }
        onClose={ () => setViewTable(null) }
        maxWidth="sm"
        fullWidth
        PaperProps={ { sx: { borderRadius: 3 } } }
      >
        <DialogTitle sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }>
          <Typography variant="h6" fontWeight={ 600 }>
            Стіл №{ viewTable?.number } { viewTable?.name ? `(${viewTable.name})` : '' }
          </Typography>
          <IconButton onClick={ () => setViewTable(null) } size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {
            viewTable && (
              <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2 } }>
                <Box sx={ { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 } }>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Секція</Typography>
                    <Typography fontWeight={ 500 }>{ sectionLabels[viewTable.section] }</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Місткість</Typography>
                    <Typography fontWeight={ 500 }>{ viewTable.capacity } осіб</Typography>
                  </Box>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">Статус</Typography>
                  <Box sx={ { mt: 0.5 } }>
                    <Chip
                      label={ statusLabels[viewTable.status] }
                      color={ statusColors[viewTable.status] }
                      size="small"
                    />
                  </Box>
                </Box>
              </Box>
            )
          }
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default TableManagement;
