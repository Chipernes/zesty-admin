import { useState, useMemo, useCallback } from 'react';
import { useCreateStaffMutation } from '../../../../basics/graphql/mutations/staff/createStaff.ts';
import { useRemoveStaffMutation } from '../../../../basics/graphql/mutations/staff/removeStaff.ts';
import { useUpdateStaffMutation } from '../../../../basics/graphql/mutations/staff/updateStaff.ts';
import useGetAllStaff from '../../../../basics/graphql/queries/staff/getAllStaff.ts';
import { Staff, StaffPosition, StaffStatus, Gender, SalaryType } from '../../../../generated/zesty.types.ts';

export const useStaffManagementData = () => {
  const { data: staff, loading, error } = useGetAllStaff();

  return { staff, loading, error };
};

export const useStaffManagementFilters = (
  staff: Staff[],
  searchTerm: string,
  positionFilter: StaffPosition | 'ALL',
  statusFilter: StaffStatus | 'ALL',
) => {
  const filteredStaff = useMemo(() => {
    return staff.filter((member) => {
      const fullName = `${member.firstName} ${member.lastName}`.toLowerCase();
      const matchesSearch = searchTerm === ''
        || fullName.includes(searchTerm.toLowerCase())
        || member.phoneNumber?.includes(searchTerm);

      const matchesPosition = positionFilter === 'ALL' || member.position === positionFilter;
      const matchesStatus = statusFilter === 'ALL' || member.status === statusFilter;

      return matchesSearch && matchesPosition && matchesStatus;
    });
  }, [staff, searchTerm, positionFilter, statusFilter]);

  return { filteredStaff };
};

export const useStaffManagementHandlers = (onRefetch: () => void) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [positionFilter, setPositionFilter] = useState<StaffPosition | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<StaffStatus | 'ALL'>('ALL');

  const [createStaff, { loading: createLoading }] = useCreateStaffMutation();
  const [updateStaff, { loading: updateLoading }] = useUpdateStaffMutation();
  const [removeStaff, { loading: removeLoading }] = useRemoveStaffMutation();

  const handleOpenCreate = useCallback(() => {
    setSelectedStaff(null);
    setIsFormOpen(true);
  }, []);

  const handleOpenEdit = useCallback((staff: Staff) => {
    setSelectedStaff(staff);
    setIsFormOpen(true);
  }, []);

  const handleOpenDelete = useCallback((staff: Staff) => {
    setSelectedStaff(staff);
    setIsDeleteOpen(true);
  }, []);

  const handleCloseForm = useCallback(() => {
    setIsFormOpen(false);
    setSelectedStaff(null);
  }, []);

  const handleCloseDelete = useCallback(() => {
    setIsDeleteOpen(false);
    setSelectedStaff(null);
  }, []);

  const handleSubmit = useCallback(async (values: Record<string, unknown>) => {
    const input = {
      firstName: values.firstName as string,
      lastName: values.lastName as string,
      gender: values.gender as Gender,
      phoneNumber: values.phoneNumber as string,
      address: values.address as string,
      position: values.position as StaffPosition,
      status: values.status as StaffStatus,
      photo: values.photo as string || null,
      baseSalary: values.baseSalary ? Number(values.baseSalary) : null,
      salaryType: values.salaryType as SalaryType || null,
      bankAccount: values.bankAccount as string || null,
      bankName: values.bankName as string || null,
    };

    if (selectedStaff) {
      await updateStaff(selectedStaff._id, input);
    } else {
      await createStaff(input);
    }

    handleCloseForm();
    onRefetch();
  }, [selectedStaff, createStaff, updateStaff, handleCloseForm, onRefetch]);

  const handleDelete = useCallback(async () => {
    if (!selectedStaff) return;

    await removeStaff(selectedStaff._id);
    handleCloseDelete();
    onRefetch();
  }, [selectedStaff, removeStaff, handleCloseDelete, onRefetch]);

  return {
    isFormOpen,
    isDeleteOpen,
    selectedStaff,
    searchTerm,
    positionFilter,
    statusFilter,
    setSearchTerm,
    setPositionFilter,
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
