import { useState, useMemo, useCallback } from 'react';
import { useCreateMenuMutation } from '../../../../basics/graphql/mutations/menus/createMenu.ts';
import { useRemoveMenuMutation } from '../../../../basics/graphql/mutations/menus/removeMenu.ts';
import { useUpdateMenuMutation } from '../../../../basics/graphql/mutations/menus/updateMenu.ts';
import useGetAllMenus from '../../../../basics/graphql/queries/getAllMenus.ts';
import { Menu } from '../../../../generated/zesty.types.ts';

export const useMenuManagementData = () => {
  const { data: menus, loading, error } = useGetAllMenus();

  return { menus, loading, error };
};

export const useMenuManagementFilters = (
  menus: Menu[],
  searchTerm: string,
) => {
  const filteredMenus = useMemo(() => {
    return menus.filter((menu) => {
      const matchesSearch = searchTerm === ''
        || menu.title.toLowerCase().includes(searchTerm.toLowerCase())
        || menu.type?.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesSearch;
    });
  }, [menus, searchTerm]);

  return { filteredMenus };
};

export const useMenuManagementHandlers = (onRefetch: () => void) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState<Menu | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [createMenu, { loading: createLoading }] = useCreateMenuMutation();
  const [updateMenu, { loading: updateLoading }] = useUpdateMenuMutation();
  const [removeMenu, { loading: removeLoading }] = useRemoveMenuMutation();

  const handleOpenCreate = useCallback(() => {
    setSelectedMenu(null);
    setIsFormOpen(true);
  }, []);

  const handleOpenEdit = useCallback((menu: Menu) => {
    setSelectedMenu(menu);
    setIsFormOpen(true);
  }, []);

  const handleOpenDelete = useCallback((menu: Menu) => {
    setSelectedMenu(menu);
    setIsDeleteOpen(true);
  }, []);

  const handleCloseForm = useCallback(() => {
    setIsFormOpen(false);
    setSelectedMenu(null);
  }, []);

  const handleCloseDelete = useCallback(() => {
    setIsDeleteOpen(false);
    setSelectedMenu(null);
  }, []);

  const handleSubmit = useCallback(async (values: Record<string, unknown>) => {
    const input = {
      title: values.title as string,
      type: values.type as string,
    };

    if (selectedMenu) {
      await updateMenu(selectedMenu._id, input);
    } else {
      await createMenu(input);
    }

    handleCloseForm();
    onRefetch();
  }, [selectedMenu, createMenu, updateMenu, handleCloseForm, onRefetch]);

  const handleDelete = useCallback(async () => {
    if (!selectedMenu) return;

    await removeMenu(selectedMenu._id);
    handleCloseDelete();
    onRefetch();
  }, [selectedMenu, removeMenu, handleCloseDelete, onRefetch]);

  return {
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
    isSubmitting: createLoading || updateLoading,
    isDeleting: removeLoading,
  };
};
