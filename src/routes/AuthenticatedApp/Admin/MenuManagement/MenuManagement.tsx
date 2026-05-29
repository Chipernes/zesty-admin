import CloseIcon from '@mui/icons-material/Close';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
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
import { Menu } from '../../../../generated/zesty.types.ts';
import {
  useMenuManagementData,
  useMenuManagementFilters,
  useMenuManagementHandlers,
} from './MenuManagement.hooks.ts';

const columns: Column<Menu>[] = [
  { id: 'title', label: 'Назва', minWidth: 200 },
  { id: 'type', label: 'Тип', minWidth: 150 },
];

const formFields: FormField[] = [
  { name: 'title', label: 'Назва меню', type: 'text', required: true },
  { name: 'type', label: 'Тип меню (англійською)', type: 'text', required: true, placeholder: 'main, drinks, desserts, appetizers...' },
];

const MenuManagement = () => {
  const { menus, loading, error } = useMenuManagementData();
  const [viewMenu, setViewMenu] = useState<Menu | null>(null);

  const {
    isFormOpen,
    isDeleteOpen,
    selectedMenu,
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
  } = useMenuManagementHandlers(() => window.location.reload());

  const { filteredMenus } = useMenuManagementFilters(menus, searchTerm);

  if (error) {
    return (
      <Box>
        <AdminPageHeader title="Керування меню" />
        <Alert severity="error">Помилка завантаження даних: { error.message }</Alert>
      </Box>
    );
  }

  const initialValues = selectedMenu
    ? {
      title: selectedMenu.title,
      type: selectedMenu.type || '',
    }
    : {
      title: '',
      type: '',
    };

  return (
    <Box>
      <AdminPageHeader
        title="Керування меню"
        onAdd={ handleOpenCreate }
        addLabel="Додати меню"
      />

      <AdminFilterBar
        searchValue={ searchTerm }
        onSearchChange={ setSearchTerm }
        searchPlaceholder="Пошук за назвою або типом..."
      />

      <AdminDataTable
        columns={ columns }
        data={ filteredMenus }
        loading={ loading }
        onView={ setViewMenu }
        onEdit={ handleOpenEdit }
        onDelete={ handleOpenDelete }
        emptyMessage="Меню не знайдено"
      />

      <AdminFormModal
        open={ isFormOpen }
        onClose={ handleCloseForm }
        title={ selectedMenu ? 'Редагувати меню' : 'Додати меню' }
        fields={ formFields }
        initialValues={ initialValues }
        onSubmit={ handleSubmit }
        loading={ isSubmitting }
        submitLabel={ selectedMenu ? 'Зберегти' : 'Створити' }
      />

      <AdminDeleteDialog
        open={ isDeleteOpen }
        onClose={ handleCloseDelete }
        onConfirm={ handleDelete }
        title="Видалити меню?"
        message={
          `Ви впевнені, що хочете видалити меню "${selectedMenu?.title}"? `
          + 'Всі страви цього меню залишаться, але будуть відв\'язані.'
        }
        loading={ isDeleting }
      />

      <Dialog
        open={ !!viewMenu }
        onClose={ () => setViewMenu(null) }
        maxWidth="sm"
        fullWidth
        PaperProps={ { sx: { borderRadius: 3 } } }
      >
        <DialogTitle sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }>
          <Typography variant="h6" fontWeight={ 600 }>{ viewMenu?.title }</Typography>
          <IconButton onClick={ () => setViewMenu(null) } size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {
            viewMenu && (
              <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2 } }>
                <Box>
                  <Typography variant="caption" color="text.secondary">Тип меню</Typography>
                  <Typography fontWeight={ 500 }>{ viewMenu.type }</Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">Створено</Typography>
                  <Typography fontWeight={ 500 }>
                    { new Date(viewMenu.created).toLocaleDateString('uk-UA') }
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">Оновлено</Typography>
                  <Typography fontWeight={ 500 }>
                    { new Date(viewMenu.updated).toLocaleDateString('uk-UA') }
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

export default MenuManagement;
