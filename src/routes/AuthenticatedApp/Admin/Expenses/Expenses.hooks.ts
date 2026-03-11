import { useState, useMemo, useCallback } from 'react';
import { useCreateExpenseMutation } from '../../../../basics/graphql/mutations/expenses/createExpense.ts';
import { useRemoveExpenseMutation } from '../../../../basics/graphql/mutations/expenses/removeExpense.ts';
import { useUpdateExpenseMutation } from '../../../../basics/graphql/mutations/expenses/updateExpense.ts';
import useGetAllExpensesPaginated from '../../../../basics/graphql/queries/expenses/getAllExpensesPaginated.ts';
import { Expense, ExpenseCategory, PaginationMeta } from '../../../../generated/zesty.types.ts';

const ITEMS_PER_PAGE = 15;

export const useExpensesData = () => {
  const [page, setPage] = useState(1);

  const { data, loading, error, refetch } = useGetAllExpensesPaginated(
    undefined,
    { page, limit: ITEMS_PER_PAGE },
  );

  return {
    expenses: data?.items || [],
    meta: data?.meta || null,
    loading,
    error,
    refetch,
    page,
    setPage,
  };
};

export const useExpensesFilters = (
  expenses: Expense[],
  searchTerm: string,
  categoryFilter: ExpenseCategory | 'ALL',
  meta: PaginationMeta | null,
) => {
  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      const matchesSearch = searchTerm === ''
        || expense.description?.toLowerCase().includes(searchTerm.toLowerCase())
        || expense.supplier?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = categoryFilter === 'ALL' || expense.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [expenses, searchTerm, categoryFilter]);

  const stats = useMemo(() => {
    const totalAmount = expenses.reduce((sum, e) => sum + e.amount, 0);
    const thisMonthExpenses = expenses.filter((e) => {
      const expenseDate = new Date(e.date);
      const now = new Date();
      return expenseDate.getMonth() === now.getMonth() && expenseDate.getFullYear() === now.getFullYear();
    });
    const thisMonthTotal = thisMonthExpenses.reduce((sum, e) => sum + e.amount, 0);

    const categoryTotals = expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {} as Record<string, number>);

    const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

    return {
      totalAmount,
      thisMonthTotal,
      expensesCount: meta?.total || expenses.length,
      topCategory: topCategory ? topCategory[0] : '-',
    };
  }, [expenses, meta]);

  return { filteredExpenses, stats };
};

export const useExpensesHandlers = (onRefetch: () => void) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ExpenseCategory | 'ALL'>('ALL');

  const [createExpense, { loading: createLoading }] = useCreateExpenseMutation();
  const [updateExpense, { loading: updateLoading }] = useUpdateExpenseMutation();
  const [removeExpense, { loading: removeLoading }] = useRemoveExpenseMutation();

  const handleOpenCreate = useCallback(() => {
    setSelectedExpense(null);
    setIsFormOpen(true);
  }, []);

  const handleOpenEdit = useCallback((expense: Expense) => {
    setSelectedExpense(expense);
    setIsFormOpen(true);
  }, []);

  const handleOpenDelete = useCallback((expense: Expense) => {
    setSelectedExpense(expense);
    setIsDeleteOpen(true);
  }, []);

  const handleCloseForm = useCallback(() => {
    setIsFormOpen(false);
    setSelectedExpense(null);
  }, []);

  const handleCloseDelete = useCallback(() => {
    setIsDeleteOpen(false);
    setSelectedExpense(null);
  }, []);

  const handleSubmit = useCallback(async (values: Record<string, unknown>) => {
    const input = {
      category: values.category as ExpenseCategory,
      amount: Number(values.amount),
      description: values.description as string,
      date: new Date(values.date as string).toISOString(),
      supplier: values.supplier as string || undefined,
      invoiceNumber: values.invoiceNumber as string || undefined,
    };

    if (selectedExpense) {
      await updateExpense(selectedExpense._id, input);
    } else {
      await createExpense(input);
    }

    handleCloseForm();
    onRefetch();
  }, [selectedExpense, createExpense, updateExpense, handleCloseForm, onRefetch]);

  const handleDelete = useCallback(async () => {
    if (!selectedExpense) return;

    await removeExpense(selectedExpense._id);
    handleCloseDelete();
    onRefetch();
  }, [selectedExpense, removeExpense, handleCloseDelete, onRefetch]);

  return {
    isFormOpen,
    isDeleteOpen,
    selectedExpense,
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
