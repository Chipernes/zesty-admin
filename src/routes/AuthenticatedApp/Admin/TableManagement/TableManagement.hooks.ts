import { useState, useMemo, useCallback } from 'react';
import { useCreateTableMutation } from '../../../../basics/graphql/mutations/tables/createTable.ts';
import { useRemoveTableMutation } from '../../../../basics/graphql/mutations/tables/removeTable.ts';
import { useUpdateTableMutation } from '../../../../basics/graphql/mutations/tables/updateTable.ts';
import useGetAllTables from '../../../../basics/graphql/queries/tables/getAllTables.ts';
import { Table, TableSection, TableStatus } from '../../../../generated/zesty.types.ts';

export const useTableManagementData = () => {
  const { data: tables, loading, error } = useGetAllTables();

  return { tables, loading, error };
};

export const useTableManagementFilters = (
  tables: Table[],
  searchTerm: string,
  sectionFilter: TableSection | 'ALL',
  statusFilter: TableStatus | 'ALL',
) => {
  const filteredTables = useMemo(() => {
    return tables
      .filter((table) => {
        const matchesSearch = searchTerm === ''
          || table.number.toString().includes(searchTerm)
          || (table.name?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);

        const matchesSection = sectionFilter === 'ALL' || table.section === sectionFilter;
        const matchesStatus = statusFilter === 'ALL' || table.status === statusFilter;

        return matchesSearch && matchesSection && matchesStatus;
      })
      .sort((a, b) => a.number - b.number);
  }, [tables, searchTerm, sectionFilter, statusFilter]);

  return { filteredTables };
};

export const useTableManagementHandlers = (onRefetch: () => void) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sectionFilter, setSectionFilter] = useState<TableSection | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<TableStatus | 'ALL'>('ALL');

  const [createTable, { loading: createLoading }] = useCreateTableMutation();
  const [updateTable, { loading: updateLoading }] = useUpdateTableMutation();
  const [removeTable, { loading: removeLoading }] = useRemoveTableMutation();

  const handleOpenCreate = useCallback(() => {
    setSelectedTable(null);
    setIsFormOpen(true);
  }, []);

  const handleOpenEdit = useCallback((table: Table) => {
    setSelectedTable(table);
    setIsFormOpen(true);
  }, []);

  const handleOpenDelete = useCallback((table: Table) => {
    setSelectedTable(table);
    setIsDeleteOpen(true);
  }, []);

  const handleCloseForm = useCallback(() => {
    setIsFormOpen(false);
    setSelectedTable(null);
  }, []);

  const handleCloseDelete = useCallback(() => {
    setIsDeleteOpen(false);
    setSelectedTable(null);
  }, []);

  const handleSubmit = useCallback(async (values: Record<string, unknown>) => {
    const input = {
      number: Number(values.number),
      name: values.name as string || null,
      section: values.section as TableSection,
      capacity: Number(values.capacity),
      status: values.status as TableStatus,
    };

    if (selectedTable) {
      await updateTable(selectedTable._id, input);
    } else {
      await createTable(input);
    }

    handleCloseForm();
    onRefetch();
  }, [selectedTable, createTable, updateTable, handleCloseForm, onRefetch]);

  const handleDelete = useCallback(async () => {
    if (!selectedTable) return;

    await removeTable(selectedTable._id);
    handleCloseDelete();
    onRefetch();
  }, [selectedTable, removeTable, handleCloseDelete, onRefetch]);

  return {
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
    isSubmitting: createLoading || updateLoading,
    isDeleting: removeLoading,
  };
};
