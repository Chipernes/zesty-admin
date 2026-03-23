import { ReactNode } from 'react';

export type FormField = {
  name: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'textarea' | 'date' | 'image';
  required?: boolean;
  options?: { value: string; label: string }[];
  placeholder?: string;
  multiline?: boolean;
  rows?: number;
  min?: number;
  max?: number;
  folder?: string; // For image uploads
};

export type AdminFormModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  fields: FormField[];
  initialValues?: Record<string, unknown>;
  onSubmit: (values: Record<string, unknown>) => Promise<void>;
  loading?: boolean;
  submitLabel?: string;
  children?: ReactNode;
};
