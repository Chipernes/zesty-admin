import SearchIcon from '@mui/icons-material/Search';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import InputAdornment from '@mui/material/InputAdornment';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { AdminFilterBarProps } from './AdminFilterBar.types';

const AdminFilterBar = ({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Пошук...',
  filters = [],
}: AdminFilterBarProps) => {
  return (
    <Paper
      sx={
        {
          p: 2.5,
          mb: 3,
          display: 'flex',
          gap: 2,
          alignItems: 'center',
          flexWrap: 'wrap',
          borderRadius: 3,
          border: '1px solid #e2e8f0',
          boxShadow: 'none',
        }
      }
    >
      <TextField
        size="small"
        placeholder={ searchPlaceholder }
        value={ searchValue }
        onChange={ (e) => onSearchChange(e.target.value) }
        sx={
          {
            minWidth: 280,
            '& .MuiOutlinedInput-root': {
              backgroundColor: '#f8fafc',
              '&:hover': {
                backgroundColor: '#f1f5f9',
              },
              '&.Mui-focused': {
                backgroundColor: '#ffffff',
              },
            },
          }
        }
        slotProps={
          {
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={ { color: '#94a3b8' } } />
                </InputAdornment>
              ),
            },
          }
        }
      />
      <Box sx={ { display: 'flex', gap: 2, flexWrap: 'wrap' } }>
        {
          filters.map((filter) => (
            <FormControl key={ filter.name } size="small" sx={ { minWidth: 160 } }>
              <InputLabel>{ filter.label }</InputLabel>
              <Select
                value={ filter.value }
                label={ filter.label }
                onChange={ (e) => filter.onChange(e.target.value) }
                sx={
                  {
                    backgroundColor: '#f8fafc',
                    '&:hover': {
                      backgroundColor: '#f1f5f9',
                    },
                    '&.Mui-focused': {
                      backgroundColor: '#ffffff',
                    },
                  }
                }
              >
                {
                  filter.options.map((option) => (
                    <MenuItem key={ option.value } value={ option.value }>
                      { option.label }
                    </MenuItem>
                  ))
                }
              </Select>
            </FormControl>
          ))
        }
      </Box>
    </Paper>
  );
};

export default AdminFilterBar;
