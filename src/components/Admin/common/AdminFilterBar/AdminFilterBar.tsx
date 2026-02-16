import SearchIcon from '@mui/icons-material/Search';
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
          p: 2,
          mb: 3,
          display: 'flex',
          gap: 2,
          alignItems: 'center',
          flexWrap: 'wrap',
        }
      }
    >
      <TextField
        size="small"
        placeholder={ searchPlaceholder }
        value={ searchValue }
        onChange={ (e) => onSearchChange(e.target.value) }
        sx={ { minWidth: 250 } }
        slotProps={
          {
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={ { color: '#9ca3af' } } />
                </InputAdornment>
              ),
            },
          }
        }
      />
      {
        filters.map((filter) => (
          <FormControl key={ filter.name } size="small" sx={ { minWidth: 150 } }>
            <InputLabel>{ filter.label }</InputLabel>
            <Select
              value={ filter.value }
              label={ filter.label }
              onChange={ (e) => filter.onChange(e.target.value) }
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
    </Paper>
  );
};

export default AdminFilterBar;
