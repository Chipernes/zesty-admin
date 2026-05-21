import { useState, useMemo, useCallback, useEffect } from 'react';
import { useCreateExpenseMutation } from '../../../../basics/graphql/mutations/expenses/createExpense.ts';
import { useRemoveExpenseMutation } from '../../../../basics/graphql/mutations/expenses/removeExpense.ts';
import { useUpdateExpenseMutation } from '../../../../basics/graphql/mutations/expenses/updateExpense.ts';
import useGetAllExpensesPaginated from '../../../../basics/graphql/queries/expenses/getAllExpensesPaginated.ts';
import { Expense, ExpenseCategory, ExpenseFilterInput, ExpenseStats, PaginationMeta } from '../../../../generated/zesty.types.ts';

const ITEMS_PER_PAGE = 15;

export const useExpensesData = (categoryFilter: ExpenseCategory | 'ALL') => {
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [categoryFilter]);

  const filter: ExpenseFilterInput | undefined = categoryFilter !== 'ALL'
    ? { category: categoryFilter }
    : undefined;

  const { data, loading, error, refetch } = useGetAllExpensesPaginated(
    filter,
    { page, limit: ITEMS_PER_PAGE },
  );

  return {
    expenses: data?.items || [],
    meta: data?.meta || null,
    stats: data?.stats || null,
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
  meta: PaginationMeta | null,
  serverStats: ExpenseStats | null,
) => {
  const filteredExpenses = useMemo(() => {
    if (searchTerm === '') return expenses;

    return expenses.filter((expense) => {
      return expense.description?.toLowerCase().includes(searchTerm.toLowerCase())
        || expense.supplier?.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [expenses, searchTerm]);

  const stats = useMemo(() => ({
    thisMonthTotal: serverStats?.thisMonthTotal || 0,
    expensesCount: meta?.total || 0,
    topCategory: serverStats?.topCategory || '-',
  }), [meta, serverStats]);

  return { filteredExpenses, stats };
};

export const useExpensesHandlers = (onRefetch: () => void) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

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
