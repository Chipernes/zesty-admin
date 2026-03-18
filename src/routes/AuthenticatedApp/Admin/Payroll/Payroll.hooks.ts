import { useState, useMemo, useCallback } from 'react';
import { useCreateSalaryPaymentMutation } from '../../../../basics/graphql/mutations/salaryPayments/createSalaryPayment.ts';
import { useMarkSalaryPaymentAsPaidMutation } from '../../../../basics/graphql/mutations/salaryPayments/markSalaryPaymentAsPaid.ts';
import { useRemoveSalaryPaymentMutation } from '../../../../basics/graphql/mutations/salaryPayments/removeSalaryPayment.ts';
import { useUpdateSalaryPaymentMutation } from '../../../../basics/graphql/mutations/salaryPayments/updateSalaryPayment.ts';
import useGetAllSalaryPaymentsPaginated from '../../../../basics/graphql/queries/salaryPayments/getAllSalaryPaymentsPaginated.ts';
import useGetAllStaff from '../../../../basics/graphql/queries/staff/getAllStaff.ts';
import { SalaryPayment, PaymentStatus, Staff, PaginationMeta } from '../../../../generated/zesty.types.ts';

const ITEMS_PER_PAGE = 15;

export const usePayrollData = () => {
  const [page, setPage] = useState(1);

  const { data, loading: paymentsLoading, error: paymentsError, refetch } = useGetAllSalaryPaymentsPaginated(
    undefined,
    { page, limit: ITEMS_PER_PAGE },
  );
  const { data: staff, loading: staffLoading, error: staffError } = useGetAllStaff();

  return {
    salaryPayments: data?.items || [],
    meta: data?.meta || null,
    staff,
    loading: paymentsLoading || staffLoading,
    error: paymentsError || staffError,
    refetch,
    page,
    setPage,
  };
};

export const usePayrollFilters = (
  salaryPayments: SalaryPayment[],
  searchTerm: string,
  statusFilter: PaymentStatus | 'ALL',
  staffFilter: string | 'ALL',
  meta: PaginationMeta | null,
) => {
  const filteredPayments = useMemo(() => {
    return salaryPayments.filter((payment) => {
      const staffName = `${(payment.staff as Staff)?.firstName || ''} ${(payment.staff as Staff)?.lastName || ''}`.toLowerCase();
      const matchesSearch = searchTerm === '' || staffName.includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'ALL' || payment.status === statusFilter;
      const matchesStaff = staffFilter === 'ALL' || (payment.staff as Staff)?._id === staffFilter;

      return matchesSearch && matchesStatus && matchesStaff;
    });
  }, [salaryPayments, searchTerm, statusFilter, staffFilter]);

  const stats = useMemo(() => {
    const paidPayments = salaryPayments.filter((p) => p.status === PaymentStatus.PAID);
    const pendingPayments = salaryPayments.filter((p) => p.status === PaymentStatus.PENDING);

    const totalPaid = paidPayments.reduce((sum, p) => sum + p.totalAmount, 0);
    const totalPending = pendingPayments.reduce((sum, p) => sum + p.totalAmount, 0);
    const averageSalary = paidPayments.length > 0 ? totalPaid / paidPayments.length : 0;

    return {
      totalPaid,
      totalPending,
      pendingCount: pendingPayments.length,
      averageSalary,
      totalCount: meta?.total || salaryPayments.length,
    };
  }, [salaryPayments, meta]);

  return { filteredPayments, stats };
};

export const usePayrollHandlers = (onRefetch: () => void) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<SalaryPayment | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<PaymentStatus | 'ALL'>('ALL');
  const [staffFilter, setStaffFilter] = useState<string | 'ALL'>('ALL');

  const [createSalaryPayment, { loading: createLoading }] = useCreateSalaryPaymentMutation();
  const [updateSalaryPayment, { loading: updateLoading }] = useUpdateSalaryPaymentMutation();
  const [removeSalaryPayment, { loading: removeLoading }] = useRemoveSalaryPaymentMutation();
  const [markAsPaid, { loading: markPaidLoading }] = useMarkSalaryPaymentAsPaidMutation();

  const handleOpenCreate = useCallback(() => {
    setSelectedPayment(null);
    setIsFormOpen(true);
  }, []);

  const handleOpenEdit = useCallback((payment: SalaryPayment) => {
    setSelectedPayment(payment);
    setIsFormOpen(true);
  }, []);

  const handleOpenDelete = useCallback((payment: SalaryPayment) => {
    setSelectedPayment(payment);
    setIsDeleteOpen(true);
  }, []);

  const handleCloseForm = useCallback(() => {
    setIsFormOpen(false);
    setSelectedPayment(null);
  }, []);

  const handleCloseDelete = useCallback(() => {
    setIsDeleteOpen(false);
    setSelectedPayment(null);
  }, []);

  const handleSubmit = useCallback(async (values: Record<string, unknown>) => {
    const input = {
      staff: values.staff as string,
      baseAmount: Number(values.baseAmount),
      bonuses: Number(values.bonuses) || 0,
      deductions: Number(values.deductions) || 0,
      periodStart: new Date(values.periodStart as string).toISOString(),
      periodEnd: new Date(values.periodEnd as string).toISOString(),
      hoursWorked: values.hoursWorked ? Number(values.hoursWorked) : undefined,
      shiftsWorked: values.shiftsWorked ? Number(values.shiftsWorked) : undefined,
      notes: values.notes as string || undefined,
    };

    if (selectedPayment) {
      await updateSalaryPayment(selectedPayment._id, input);
    } else {
      await createSalaryPayment(input);
    }

    handleCloseForm();
    onRefetch();
  }, [selectedPayment, createSalaryPayment, updateSalaryPayment, handleCloseForm, onRefetch]);

  const handleDelete = useCallback(async () => {
    if (!selectedPayment) return;

    await removeSalaryPayment(selectedPayment._id);
    handleCloseDelete();
    onRefetch();
  }, [selectedPayment, removeSalaryPayment, handleCloseDelete, onRefetch]);

  const handleMarkAsPaid = useCallback(async (payment: SalaryPayment) => {
    await markAsPaid(payment._id);
    onRefetch();
  }, [markAsPaid, onRefetch]);

  return {
    isFormOpen,
    isDeleteOpen,
    selectedPayment,
    searchTerm,
    statusFilter,
    staffFilter,
    setSearchTerm,
    setStatusFilter,
    setStaffFilter,
    handleOpenCreate,
    handleOpenEdit,
    handleOpenDelete,
    handleCloseForm,
    handleCloseDelete,
    handleSubmit,
    handleDelete,
    handleMarkAsPaid,
    isSubmitting: createLoading || updateLoading,
    isDeleting: removeLoading,
    isMarkingPaid: markPaidLoading,
  };
};
