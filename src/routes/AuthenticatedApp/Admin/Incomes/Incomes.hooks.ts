import { useState, useMemo, useCallback } from 'react';
import { useCreateIncomeMutation } from '../../../../basics/graphql/mutations/incomes/createIncome.ts';
import { useRemoveIncomeMutation } from '../../../../basics/graphql/mutations/incomes/removeIncome.ts';
import { useUpdateIncomeMutation } from '../../../../basics/graphql/mutations/incomes/updateIncome.ts';
import useGetAllIncomesPaginated from '../../../../basics/graphql/queries/incomes/getAllIncomesPaginated.ts';
import { Income, IncomeCategory, PaginationMeta } from '../../../../generated/zesty.types.ts';

const ITEMS_PER_PAGE = 15;

export const useIncomesData = () => {
  const [page, setPage] = useState(1);

  const { data, loading, error, refetch } = useGetAllIncomesPaginated(
    undefined,
    { page, limit: ITEMS_PER_PAGE },
  );

  return {
    incomes: data?.items || [],
    meta: data?.meta || null,
    loading,
    error,
    refetch,
    page,
    setPage,
  };
};

export const useIncomesFilters = (
  incomes: Income[],
  searchTerm: string,
  categoryFilter: IncomeCategory | 'ALL',
  meta: PaginationMeta | null,
) => {
  const filteredIncomes = useMemo(() => {
    return incomes.filter((income) => {
      const matchesSearch = searchTerm === ''
        || income.description?.toLowerCase().includes(searchTerm.toLowerCase())
        || income.source?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = categoryFilter === 'ALL' || income.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [incomes, searchTerm, categoryFilter]);

  const stats = useMemo(() => {
    const totalAmount = incomes.reduce((sum, e) => sum + e.amount, 0);
    const thisMonthIncomes = incomes.filter((e) => {
      const incomeDate = new Date(e.date);
      const now = new Date();
      return incomeDate.getMonth() === now.getMonth() && incomeDate.getFullYear() === now.getFullYear();
    });
    const thisMonthTotal = thisMonthIncomes.reduce((sum, e) => sum + e.amount, 0);

    const categoryTotals = incomes.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {} as Record<string, number>);

    const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

    return {
      totalAmount,
      thisMonthTotal,
      incomesCount: meta?.total || incomes.length,
      topCategory: topCategory ? topCategory[0] : '-',
    };
  }, [incomes, meta]);

  return { filteredIncomes, stats };
};

export const useIncomesHandlers = (onRefetch: () => void) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedIncome, setSelectedIncome] = useState<Income | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<IncomeCategory | 'ALL'>('ALL');

  const [createIncome, { loading: createLoading }] = useCreateIncomeMutation();
  const [updateIncome, { loading: updateLoading }] = useUpdateIncomeMutation();
  const [removeIncome, { loading: removeLoading }] = useRemoveIncomeMutation();

  const handleOpenCreate = useCallback(() => {
    setSelectedIncome(null);
    setIsFormOpen(true);
  }, []);

  const handleOpenEdit = useCallback((income: Income) => {
    setSelectedIncome(income);
    setIsFormOpen(true);
  }, []);

  const handleOpenDelete = useCallback((income: Income) => {
    setSelectedIncome(income);
    setIsDeleteOpen(true);
  }, []);

  const handleCloseForm = useCallback(() => {
    setIsFormOpen(false);
    setSelectedIncome(null);
  }, []);

  const handleCloseDelete = useCallback(() => {
    setIsDeleteOpen(false);
    setSelectedIncome(null);
  }, []);

  const handleSubmit = useCallback(async (values: Record<string, unknown>) => {
    const input = {
      category: values.category as IncomeCategory,
      amount: Number(values.amount),
      description: values.description as string,
      date: new Date(values.date as string).toISOString(),
      source: values.source as string || undefined,
      referenceNumber: values.referenceNumber as string || undefined,
    };

    if (selectedIncome) {
      await updateIncome(selectedIncome._id, input);
    } else {
      await createIncome(input);
    }

    handleCloseForm();
    onRefetch();
  }, [selectedIncome, createIncome, updateIncome, handleCloseForm, onRefetch]);

  const handleDelete = useCallback(async () => {
    if (!selectedIncome) return;

    await removeIncome(selectedIncome._id);
    handleCloseDelete();
    onRefetch();
  }, [selectedIncome, removeIncome, handleCloseDelete, onRefetch]);

  return {
    isFormOpen,
    isDeleteOpen,
    selectedIncome,
    searchTerm,
    categoryFilter,
    setSearchTerm,
    setCategoryFilter,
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
