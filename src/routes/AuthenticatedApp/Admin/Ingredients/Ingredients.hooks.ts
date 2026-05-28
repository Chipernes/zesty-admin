import { useState, useMemo, useCallback } from 'react';
import { useCreateIngredientMutation } from '../../../../basics/graphql/mutations/ingredients/createIngredient.ts';
import { useDeleteIngredientMutation } from '../../../../basics/graphql/mutations/ingredients/deleteIngredient.ts';
import { useUpdateIngredientMutation } from '../../../../basics/graphql/mutations/ingredients/updateIngredient.ts';
import useGetAllIngredients from '../../../../basics/graphql/queries/ingredients/getAllIngredients.ts';
import { Ingredient, IngredientUnit } from '../../../../generated/zesty.types.ts';

export const useIngredientsData = () => {
  const { data: ingredients, loading, error, refetch } = useGetAllIngredients();

  return {
    ingredients,
    loading,
    error,
    refetch,
  };
};

export const useIngredientsFilters = (
  ingredients: Ingredient[],
  searchTerm: string,
  stockFilter: string,
) => {
  const filteredIngredients = useMemo(() => {
    return ingredients.filter((ingredient) => {
      const matchesSearch = ingredient.title.toLowerCase().includes(searchTerm.toLowerCase());

      let matchesStock = true;
      if (stockFilter === 'LOW') {
        matchesStock = ingredient.stock > 0 && ingredient.stock <= ingredient.minStockLevel;
      } else if (stockFilter === 'OUT') {
        matchesStock = ingredient.stock <= 0;
      } else if (stockFilter === 'OK') {
        matchesStock = ingredient.stock > ingredient.minStockLevel;
      }

      return matchesSearch && matchesStock;
    });
  }, [ingredients, searchTerm, stockFilter]);

  const stats = useMemo(() => {
    const now = new Date();
    const totalCount = ingredients.length;
    const lowStockCount = ingredients.filter(
      (i) => i.stock <= i.minStockLevel,
    ).length;
    const expiredCount = ingredients.filter(
      (i) => i.expiryDate && new Date(i.expiryDate) < now,
    ).length;
    const totalValue = ingredients.reduce(
      (sum, i) => sum + i.stock * i.costPerUnit,
      0,
    );

    return { totalCount, lowStockCount, expiredCount, totalValue };
  }, [ingredients]);

  return { filteredIngredients, stats };
};

export const useIngredientsHandlers = (refetch: () => void) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [stockFilter, setStockFilter] = useState('ALL');

  const [createIngredient, { loading: isCreating }] = useCreateIngredientMutation();
  const [updateIngredient, { loading: isUpdating }] = useUpdateIngredientMutation();
  const [deleteIngredient, { loading: isDeleting }] = useDeleteIngredientMutation();

  const handleOpenCreate = useCallback(() => {
    setSelectedIngredient(null);
    setIsFormOpen(true);
  }, []);

  const handleOpenEdit = useCallback((ingredient: Ingredient) => {
    setSelectedIngredient(ingredient);
    setIsFormOpen(true);
  }, []);

  const handleOpenDelete = useCallback((ingredient: Ingredient) => {
    setSelectedIngredient(ingredient);
    setIsDeleteOpen(true);
  }, []);

  const handleCloseForm = useCallback(() => {
    setIsFormOpen(false);
    setSelectedIngredient(null);
  }, []);

  const handleCloseDelete = useCallback(() => {
    setIsDeleteOpen(false);
    setSelectedIngredient(null);
  }, []);

  const handleSubmit = useCallback(
    async (values: Record<string, unknown>) => {
      const input = {
        title: values.title as string,
        unit: values.unit as IngredientUnit,
        stock: Number(values.stock),
        minStockLevel: Number(values.minStockLevel) || 0,
        costPerUnit: Number(values.costPerUnit) || 0,
        isAllergic: values.isAllergic === 'true',
        photo: (values.photo as string) || undefined,
        receivedDate: (values.receivedDate as string) || undefined,
        expiryDate: (values.expiryDate as string) || undefined,
        storageConditions: (values.storageConditions as string) || undefined,
        supplier: (values.supplier as string) || undefined,
        batchNote: (values.batchNote as string) || undefined,
      };

      if (selectedIngredient) {
        await updateIngredient(selectedIngredient._id, input);
      } else {
        await createIngredient(input);
      }

      refetch();
      handleCloseForm();
    },
    [selectedIngredient, createIngredient, updateIngredient, refetch, handleCloseForm],
  );

  const handleDelete = useCallback(async () => {
    if (selectedIngredient) {
      await deleteIngredient(selectedIngredient._id);
      refetch();
      handleCloseDelete();
    }
  }, [selectedIngredient, deleteIngredient, refetch, handleCloseDelete]);

  return {
    isFormOpen,
    isDeleteOpen,
    selectedIngredient,
    searchTerm,
    stockFilter,
    setSearchTerm,
    setStockFilter,
    handleOpenCreate,
    handleOpenEdit,
    handleOpenDelete,
    handleCloseForm,
    handleCloseDelete,
    handleSubmit,
    handleDelete,
    isSubmitting: isCreating || isUpdating,
    isDeleting,
  };
};
