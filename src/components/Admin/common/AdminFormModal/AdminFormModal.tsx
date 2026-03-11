import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { useState, useEffect } from 'react';
import { AdminFormModalProps, FormField } from './AdminFormModal.types';

const AdminFormModal = ({
  open,
  onClose,
  title,
  fields,
  initialValues = {},
  onSubmit,
  loading = false,
  submitLabel = 'Зберегти',
  children,
}: AdminFormModalProps) => {
  const [values, setValues] = useState<Record<string, unknown>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      const defaultValues: Record<string, unknown> = {};
      fields.forEach((field) => {
        defaultValues[field.name] = initialValues[field.name] ?? '';
      });
      setValues(defaultValues);
      setErrors({});
    }
  }, [open, initialValues, fields]);

  const handleChange = (name: string, value: unknown) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    fields.forEach((field) => {
      if (field.required && !values[field.name]) {
        newErrors[field.name] = 'Це поле є обов\'язковим';
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    await onSubmit(values);
  };

  const renderField = (field: FormField) => {
    const value = values[field.name] ?? '';

    if (field.type === 'select' && field.options) {
      return (
        <FormControl key={ field.name } fullWidth error={ !!errors[field.name] }>
          <InputLabel required={ field.required }>{ field.label }</InputLabel>
          <Select
            value={ value as string }
            label={ field.label }
            onChange={ (e) => handleChange(field.name, e.target.value) }
          >
            {
              field.options.map((option) => (
                <MenuItem key={ option.value } value={ option.value }>
                  { option.label }
                </MenuItem>
              ))
            }
          </Select>
          {
            errors[field.name] && (
              <Box sx={ { color: 'error.main', fontSize: '0.75rem', mt: 0.5 } }>
                { errors[field.name] }
              </Box>
            )
          }
        </FormControl>
      );
    }

    const inputType = field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text';

    return (
      <TextField
        key={ field.name }
        fullWidth
        label={ field.label }
        type={ inputType }
        value={ value }
        onChange={
          (e) => handleChange(
            field.name,
            field.type === 'number' ? Number(e.target.value) : e.target.value,
          )
        }
        required={ field.required }
        error={ !!errors[field.name] }
        helperText={ errors[field.name] }
        placeholder={ field.placeholder }
        multiline={ field.multiline || field.type === 'textarea' }
        rows={ field.rows || (field.type === 'textarea' ? 3 : 1) }
        slotProps={
          {
            htmlInput: {
              min: field.min,
              max: field.max,
            },
            inputLabel: field.type === 'date' ? { shrink: true } : undefined,
          }
        }
      />
    );
  };

  return (
    <Dialog open={ open } onClose={ onClose } maxWidth="sm" fullWidth>
      <DialogTitle sx={ { fontWeight: 600 } }>{ title }</DialogTitle>
      <DialogContent>
        <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2, pt: 1 } }>
          { fields.map(renderField) }
          { children }
        </Box>
      </DialogContent>
      <DialogActions sx={ { p: 2, pt: 0 } }>
        <Button onClick={ onClose } disabled={ loading } sx={ { textTransform: 'none' } }>
          Скасувати
        </Button>
        <Button
          onClick={ handleSubmit }
          variant="contained"
          disabled={ loading }
          sx={
            {
              textTransform: 'none',
              backgroundColor: '#2563eb',
              '&:hover': { backgroundColor: '#1d4ed8' },
            }
          }
        >
          { loading ? 'Збереження...' : submitLabel }
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AdminFormModal;
