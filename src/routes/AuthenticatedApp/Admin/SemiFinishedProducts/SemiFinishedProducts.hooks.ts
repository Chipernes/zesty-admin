import { ApolloError } from '@apollo/client';
import { useState, useMemo, useCallback } from 'react';
import { useCreateSemiFinishedProductMutation }
  from '../../../../basics/graphql/mutations/semiFinishedProducts/createSemiFinishedProduct.ts';
import { useDeleteSemiFinishedProductMutation }
  from '../../../../basics/graphql/mutations/semiFinishedProducts/deleteSemiFinishedProduct.ts';
import { useProduceSemiFinishedProductMutation }
  from '../../../../basics/graphql/mutations/semiFinishedProducts/produceSemiFinishedProduct.ts';
import { useUpdateSemiFinishedProductMutation }
  from '../../../../basics/graphql/mutations/semiFinishedProducts/updateSemiFinishedProduct.ts';
import useGetAllIngredients
  from '../../../../basics/graphql/queries/ingredients/getAllIngredients.ts';
import useGetAllSemiFinishedProducts
  from '../../../../basics/graphql/queries/semiFinishedProducts/getAllSemiFinishedProducts.ts';
import {
  SemiFinishedProduct,
  IngredientUnit,
  RecipeItemInput,
} from '../../../../generated/zesty.types.ts';

export const useSemiFinishedProductsData = () => {
  const { data: products, loading, error, refetch } = useGetAllSemiFinishedProducts();
  const { data: ingredients, loading: ingredientsLoading } = useGetAllIngredients();

  return {
    products,
    ingredients,
    loading: loading || ingredientsLoading,
    error,
    refetch,
  };
};

export const useSemiFinishedProductsFilters = (
  products: SemiFinishedProduct[],
  searchTerm: string,
  stockFilter: string,
) => {
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());

      let matchesStock = true;
      if (stockFilter === 'LOW') {
        matchesStock = product.stock > 0 && product.stock <= 10;
      } else if (stockFilter === 'OUT') {
        matchesStock = product.stock <= 0;
      } else if (stockFilter === 'OK') {
        matchesStock = product.stock > 10;
      }

      return matchesSearch && matchesStock;
    });
  }, [products, searchTerm, stockFilter]);

  const stats = useMemo(() => {
    const now = new Date();
    const totalCount = products.length;
    const lowStockCount = products.filter((p) => p.stock <= 10).length;
    const outOfStockCount = products.filter((p) => p.stock <= 0).length;
    const expiredCount = products.filter(
      (p) => p.expiryDate && new Date(p.expiryDate) < now,
    ).length;

    return { totalCount, lowStockCount, outOfStockCount, expiredCount };
  }, [products]);

  return { filteredProducts, stats };
};

export const useSemiFinishedProductsHandlers = (refetch: () => void) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isProduceOpen, setIsProduceOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<SemiFinishedProduct | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [stockFilter, setStockFilter] = useState('ALL');
  const [produceError, setProduceError] = useState<string | null>(null);

  const [createProduct, { loading: isCreating }] = useCreateSemiFinishedProductMutation();
  const [updateProduct, { loading: isUpdating }] = useUpdateSemiFinishedProductMutation();
  const [deleteProduct, { loading: isDeleting }] = useDeleteSemiFinishedProductMutation();
  const [produceProduct, { loading: isProducing }] = useProduceSemiFinishedProductMutation();

  const handleOpenCreate = useCallback(() => {
    setSelectedProduct(null);
    setIsFormOpen(true);
  }, []);

  const handleOpenEdit = useCallback((product: SemiFinishedProduct) => {
    setSelectedProduct(product);
    setIsFormOpen(true);
  }, []);

  const handleOpenDelete = useCallback((product: SemiFinishedProduct) => {
    setSelectedProduct(product);
    setIsDeleteOpen(true);
  }, []);

  const handleOpenProduce = useCallback((product: SemiFinishedProduct) => {
    setSelectedProduct(product);
    setProduceError(null);
    setIsProduceOpen(true);
  }, []);

  const handleCloseForm = useCallback(() => {
    setIsFormOpen(false);
    setSelectedProduct(null);
  }, []);

  const handleCloseDelete = useCallback(() => {
    setIsDeleteOpen(false);
    setSelectedProduct(null);
  }, []);

  const handleCloseProduce = useCallback(() => {
    setIsProduceOpen(false);
    setSelectedProduct(null);
    setProduceError(null);
  }, []);

  const handleSubmit = useCallback(
    async (values: Record<string, unknown>) => {
      const recipeInput = values.recipe as RecipeItemInput[] | undefined;

      const input = {
        title: values.title as string,
        description: (values.description as string) || undefined,
        unit: values.unit as IngredientUnit,
        stock: Number(values.stock) || 0,
        outputQuantity: Number(values.outputQuantity) || 1,
        storageConditions: (values.storageConditions as string) || undefined,
        productionDate: (values.productionDate as string) || undefined,
        expiryDate: (values.expiryDate as string) || undefined,
        shelfLifeHours: Number(values.shelfLifeHours) || undefined,
        recipe: recipeInput?.filter((r) => r.ingredient && r.quantity > 0) || [],
      };

      if (selectedProduct) {
        await updateProduct(selectedProduct._id, input);
      } else {
        await createProduct(input);
      }

      refetch();
      handleCloseForm();
    },
    [selectedProduct, createProduct, updateProduct, refetch, handleCloseForm],
  );

  const handleDelete = useCallback(async () => {
    if (selectedProduct) {
      await deleteProduct(selectedProduct._id);
      refetch();
      handleCloseDelete();
    }
  }, [selectedProduct, deleteProduct, refetch, handleCloseDelete]);

  const handleProduce = useCallback(
    async (batches: number, shelfLifeHours?: number) => {
      if (selectedProduct) {
        try {
          setProduceError(null);
          await produceProduct({
            semiFinishedProductId: selectedProduct._id,
            batches,
            shelfLifeHours: shelfLifeHours || undefined,
          });
          refetch();
          handleCloseProduce();
        } catch (error) {
          if (error instanceof ApolloError) {
            setProduceError(error.message);
          } else {
            setProduceError('Помилка при виробництві напівфабрикату');
          }
        }
      }
    },
    [selectedProduct, produceProduct, refetch, handleCloseProduce],
  );

  return {
    isFormOpen,
    isDeleteOpen,
    isProduceOpen,
    selectedProduct,
    searchTerm,
    stockFilter,
    produceError,
    setSearchTerm,
    setStockFilter,
    handleOpenCreate,
    handleOpenEdit,
    handleOpenDelete,
    handleOpenProduce,
    handleCloseForm,
    handleCloseDelete,
    handleCloseProduce,
    handleSubmit,
    handleDelete,
    handleProduce,
    isSubmitting: isCreating || isUpdating,
    isDeleting,
    isProducing,
  };
};
