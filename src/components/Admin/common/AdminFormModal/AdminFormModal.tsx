import CloseIcon from '@mui/icons-material/Close';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControl from '@mui/material/FormControl';
import IconButton from '@mui/material/IconButton';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { useState, useEffect } from 'react';
import { ImageUpload } from '../ImageUpload';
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

    if (field.type === 'image') {
      return (
        <ImageUpload
          key={ field.name }
          value={ value as string }
          onChange={ (url) => handleChange(field.name, url) }
          label={ field.label }
          error={ errors[field.name] }
          folder={ field.folder }
        />
      );
    }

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
    <Dialog
      open={ open }
      onClose={ onClose }
      maxWidth="sm"
      fullWidth
      PaperProps={
        {
          sx: {
            borderRadius: 3,
            boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)',
          },
        }
      }
    >
      <DialogTitle
        sx={
          {
            fontWeight: 600,
            fontSize: '1.25rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pb: 1,
          }
        }
      >
        { title }
        <IconButton onClick={ onClose } size="small" sx={ { color: '#94a3b8' } }>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1 } }>
          { fields.map(renderField) }
          { children }
        </Box>
      </DialogContent>
      <DialogActions sx={ { p: 3, pt: 2, gap: 1.5 } }>
        <Button
          onClick={ onClose }
          disabled={ loading }
          sx={
            {
              color: '#64748b',
              fontWeight: 500,
              px: 3,
              '&:hover': { backgroundColor: '#f1f5f9' },
            }
          }
        >
          Скасувати
        </Button>
        <Button
          onClick={ handleSubmit }
          variant="contained"
          disabled={ loading }
          sx={
            {
              px: 3,
              background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
              boxShadow: '0 4px 14px 0 rgb(22 163 74 / 0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #15803d 0%, #16a34a 100%)',
              },
              '&:disabled': {
                background: '#e2e8f0',
              },
            }
          }
        >
          {
            loading
              ? <CircularProgress size={ 20 } sx={ { color: '#fff' } } />
              : submitLabel
          }
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AdminFormModal;
