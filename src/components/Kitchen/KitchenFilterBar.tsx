import { Refresh as RefreshIcon } from '@mui/icons-material';
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Tooltip,
  SelectChangeEvent,
  Paper,
} from '@mui/material';
import { TableSection } from '../../generated/zesty.types.ts';
import { getSectionLabel } from '../../routes/AuthenticatedApp/Kitchen/Kitchen.utils.ts';

type KitchenFilterBarProps = {
  sectionFilter: TableSection | null;
  onSectionChange: (section: TableSection | null) => void;
  onRefresh: () => void;
};

const sectionOptions = [
  TableSection.MAIN_HALL,
  TableSection.TERRACE,
  TableSection.VIP,
  TableSection.BAR,
];

const KitchenFilterBar = ({ sectionFilter, onSectionChange, onRefresh }: KitchenFilterBarProps) => {
  const handleChange = (e: SelectChangeEvent) => {
    const { value } = e.target;
    onSectionChange(value === 'ALL' ? null : value as TableSection);
  };

  return (
    <Paper
      sx={
        {
          p: 2.5,
          mb: 3,
          borderRadius: 3,
          border: '1px solid #e2e8f0',
          boxShadow: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: 2,
        }
      }
    >
      <FormControl size="small" sx={ { minWidth: 200 } }>
        <InputLabel>Секція залу</InputLabel>
        <Select
          value={ sectionFilter || 'ALL' }
          label="Секція залу"
          onChange={ handleChange }
          sx={
            {
              backgroundColor: '#f8fafc',
              '&:hover': { backgroundColor: '#f1f5f9' },
              '&.Mui-focused': { backgroundColor: '#ffffff' },
            }
          }
        >
          <MenuItem value="ALL">Всі секції</MenuItem>
          {
            sectionOptions.map((section) => (
              <MenuItem key={ section } value={ section }>
                { getSectionLabel(section) }
              </MenuItem>
            ))
          }
        </Select>
      </FormControl>

      <Box sx={ { flexGrow: 1 } } />

      <Tooltip title="Оновити">
        <IconButton
          onClick={ onRefresh }
          sx={
            {
              color: '#16a34a',
              backgroundColor: '#f0fdf4',
              '&:hover': { backgroundColor: '#dcfce7' },
            }
          }
        >
          <RefreshIcon />
        </IconButton>
      </Tooltip>
    </Paper>
  );
};

export default KitchenFilterBar;
