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
    const value = e.target.value;
    onSectionChange(value === 'ALL' ? null : value as TableSection);
  };

  return (
    <Box className="bg-white p-4 rounded-lg shadow-sm mb-6">
      <Box className="flex flex-wrap gap-4 items-center">
        <FormControl size="small" className="w-48">
          <InputLabel>Секція залу</InputLabel>
          <Select
            value={ sectionFilter || 'ALL' }
            label="Секція залу"
            onChange={ handleChange }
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

        <Box className="flex-grow" />

        <Tooltip title="Оновити">
          <IconButton onClick={ onRefresh } color="primary">
            <RefreshIcon />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
};

export default KitchenFilterBar;
