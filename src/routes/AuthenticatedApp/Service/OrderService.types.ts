import { Order, OrderStatus } from '../../../generated/zesty.types';

export type SortOrder = 'asc' | 'desc';

export type OrderServiceState = {
  searchTerm: string;
  statusFilter: OrderStatus | 'ALL';
  sortOrder: SortOrder;
  selectedOrder: Order | null;
  isDetailsModalOpen: boolean;
  isCreateModalOpen: boolean;
  isEditModalOpen: boolean;
  isDeleteDialogOpen: boolean;
  orderToDelete: Order | null;
};
