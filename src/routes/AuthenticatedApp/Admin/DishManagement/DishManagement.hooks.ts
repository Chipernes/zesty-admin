import { useState, useMemo, useCallback } from 'react';
import { useCreateDishMutation } from '../../../../basics/graphql/mutations/dishes/createDish.ts';
import { useRemoveDishMutation } from '../../../../basics/graphql/mutations/dishes/removeDish.ts';
import { useUpdateDishMutation } from '../../../../basics/graphql/mutations/dishes/updateDish.ts';
import { useSetDishIngredientsMutation } from '../../../../basics/graphql/mutations/dishIngredients/setDishIngredients.ts';
import useGetAllDishes from '../../../../basics/graphql/queries/dishes/getAllDishes.ts';
import { useLazyGetDishIngredientsByDishId } from '../../../../basics/graphql/queries/dishIngredients/getDishIngredientsByDishId.ts';
import useGetAllMenus from '../../../../basics/graphql/queries/getAllMenus.ts';
import useGetAllIngredients from '../../../../basics/graphql/queries/ingredients/getAllIngredients.ts';
import useGetAllSemiFinishedProducts from '../../../../basics/graphql/queries/semiFinishedProducts/getAllSemiFinishedProducts.ts';
import { Dish, DishStatus, Menu, DishIngredientItemInput } from '../../../../generated/zesty.types.ts';

export const useDishManagementData = () => {
  const { data: dishes, loading: dishesLoading, error: dishesError, refetch } = useGetAllDishes();
  const { data: menus, loading: menusLoading, error: menusError } = useGetAllMenus();
  const { data: ingredients, loading: ingredientsLoading } = useGetAllIngredients();
  const { data: semiFinishedProducts, loading: sfpLoading } = useGetAllSemiFinishedProducts();

  return {
    dishes,
    menus,
    ingredients,
    semiFinishedProducts,
    loading: dishesLoading || menusLoading || ingredientsLoading || sfpLoading,
    error: dishesError || menusError,
    refetch,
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
  const [setDishIngredients, { loading: settingIngredients }] = useSetDishIngredientsMutation();
  const { fetch: fetchDishIngredients, data: currentDishIngredients } = useLazyGetDishIngredientsByDishId();

  const handleOpenCreate = useCallback(() => {
    setSelectedDish(null);
    setIsFormOpen(true);
  }, []);

  const handleOpenEdit = useCallback(async (dish: Dish) => {
    setSelectedDish(dish);
    await fetchDishIngredients(dish._id);
    setIsFormOpen(true);
  }, [fetchDishIngredients]);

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

  const handleSubmit = useCallback(async (
    values: Record<string, unknown>,
    ingredientItems: DishIngredientItemInput[],
  ) => {
    const input = {
      title: values.title as string,
      description: values.description as string,
      price: Number(values.price),
      menu: values.menu as string,
      status: values.status as DishStatus,
      photo: (values.photo as string) || '',
    };

    let dishId: string;

    if (selectedDish) {
      await updateDish(selectedDish._id, input);
      dishId = selectedDish._id;
    } else {
      const created = await createDish(input);
      if (!created) {
        return;
      }
      dishId = created._id;
    }

    if (ingredientItems.length > 0) {
      await setDishIngredients({ dishId, ingredients: ingredientItems });
    }

    handleCloseForm();
    onRefetch();
  }, [selectedDish, createDish, updateDish, setDishIngredients, handleCloseForm, onRefetch]);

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
    currentDishIngredients,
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
    fetchDishIngredients,
    isSubmitting: createLoading || updateLoading || settingIngredients,
    isDeleting: removeLoading,
  };
};
