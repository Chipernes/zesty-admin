import { useState, useMemo, useCallback } from 'react';
import { useCreateDishMutation } from '../../../../basics/graphql/mutations/dishes/createDish.ts';
import { useRemoveDishMutation } from '../../../../basics/graphql/mutations/dishes/removeDish.ts';
import { useUpdateDishMutation } from '../../../../basics/graphql/mutations/dishes/updateDish.ts';
import useGetAllDishes from '../../../../basics/graphql/queries/dishes/getAllDishes.ts';
import useGetAllMenus from '../../../../basics/graphql/queries/getAllMenus.ts';
import { Dish, DishStatus, Menu } from '../../../../generated/zesty.types.ts';

export const useDishManagementData = () => {
  const { data: dishes, loading: dishesLoading, error: dishesError } = useGetAllDishes();
  const { data: menus, loading: menusLoading, error: menusError } = useGetAllMenus();

  return {
    dishes,
    menus,
    loading: dishesLoading || menusLoading,
    error: dishesError || menusError,
  };
};

export const useDishManagementFilters = (
  dishes: Dish[],
  searchTerm: string,
  statusFilter: DishStatus | 'ALL',
  menuFilter: string,
) => {
  const filteredDishes = useMemo(() => {
    return dishes.filter((dish) => {
      const matchesSearch = searchTerm === ''
        || dish.title.toLowerCase().includes(searchTerm.toLowerCase())
        || dish.description?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'ALL' || dish.status === statusFilter;
      const matchesMenu = menuFilter === 'ALL' || dish.menu?._id === menuFilter;

      return matchesSearch && matchesStatus && matchesMenu;
    });
  }, [dishes, searchTerm, statusFilter, menuFilter]);

  return { filteredDishes };
};

export const useDishManagementHandlers = (menus: Menu[], onRefetch: () => void) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<DishStatus | 'ALL'>('ALL');
  const [menuFilter, setMenuFilter] = useState<string>('ALL');

  const [createDish, { loading: createLoading }] = useCreateDishMutation();
  const [updateDish, { loading: updateLoading }] = useUpdateDishMutation();
  const [removeDish, { loading: removeLoading }] = useRemoveDishMutation();

  const handleOpenCreate = useCallback(() => {
    setSelectedDish(null);
    setIsFormOpen(true);
  }, []);

  const handleOpenEdit = useCallback((dish: Dish) => {
    setSelectedDish(dish);
    setIsFormOpen(true);
  }, []);

  const handleOpenDelete = useCallback((dish: Dish) => {
    setSelectedDish(dish);
    setIsDeleteOpen(true);
  }, []);

  const handleCloseForm = useCallback(() => {
    setIsFormOpen(false);
    setSelectedDish(null);
  }, []);

  const handleCloseDelete = useCallback(() => {
    setIsDeleteOpen(false);
    setSelectedDish(null);
  }, []);

  const handleSubmit = useCallback(async (values: Record<string, unknown>) => {
    const input = {
      title: values.title as string,
      description: values.description as string,
      price: Number(values.price),
      menu: values.menu as string,
      status: values.status as DishStatus,
      photo: (values.photo as string) || '',
    };

    if (selectedDish) {
      await updateDish(selectedDish._id, input);
    } else {
      await createDish(input);
    }

    handleCloseForm();
    onRefetch();
  }, [selectedDish, createDish, updateDish, handleCloseForm, onRefetch]);

  const handleDelete = useCallback(async () => {
    if (!selectedDish) return;

    await removeDish(selectedDish._id);
    handleCloseDelete();
    onRefetch();
  }, [selectedDish, removeDish, handleCloseDelete, onRefetch]);

  const menuOptions = useMemo(() => [
    { value: 'ALL', label: 'Всі меню' },
    ...menus.map((menu) => ({ value: menu._id, label: menu.title })),
  ], [menus]);

  return {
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
    isSubmitting: createLoading || updateLoading,
    isDeleting: removeLoading,
  };
};
