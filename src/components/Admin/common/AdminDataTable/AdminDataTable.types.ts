import { ReactNode } from 'react';

export type Column<T> = {
  id: keyof T | string;
  label: string;
  minWidth?: number;
  align?: 'left' | 'right' | 'center';
  format?: (value: unknown, row: T) => ReactNode;
};

export type AdminDataTableProps<T> = {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => void;
  onRowClick?: (item: T) => void;
  actions?: boolean;
  getRowId?: (row: T) => string;
  emptyMessage?: string;
};
