import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TableSortLabel,
  Chip,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
} from '@mui/material';
import type { DishProfitability } from '../../../../../generated/zesty.types';
import type { SortField, SortOrder } from '../AIAnalytics.hooks';

type ProfitabilityTableProps = {
  dishes: DishProfitability[];
  sortField: SortField;
  sortOrder: SortOrder;
  filterMenu: string;
  menuOptions: string[];
  onSort: (field: SortField) => void;
  onFilterChange: (menu: string) => void;
};

const getMarginColor = (marginPercent: number): 'error' | 'warning' | 'success' => {
  if (marginPercent < 25) return 'error';
  if (marginPercent < 40) return 'warning';
  return 'success';
};

const formatCurrency = (value: number): string => {
  return `${value.toFixed(0)} грн`;
};

export const ProfitabilityTable = ({
  dishes,
  sortField,
  sortOrder,
  filterMenu,
  menuOptions,
  onSort,
  onFilterChange,
}: ProfitabilityTableProps) => {
  const columns: { field: SortField; label: string; align?: 'left' | 'right' }[] = [
    { field: 'dishTitle', label: 'Страва', align: 'left' },
    { field: 'price', label: 'Ціна', align: 'right' },
    { field: 'cost', label: 'Собівартість', align: 'right' },
    { field: 'margin', label: 'Маржа', align: 'right' },
    { field: 'marginPercent', label: 'Маржа %', align: 'right' },
    { field: 'salesCount', label: 'Продажів', align: 'right' },
    { field: 'totalProfit', label: 'Прибуток', align: 'right' },
  ];

  return (
    <Box>
      <Box sx={ { mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }>
        <Typography variant="h6">Прибутковість страв</Typography>
        <FormControl size="small" sx={ { minWidth: 200 } }>
          <InputLabel>Категорія</InputLabel>
          <Select
            value={ filterMenu }
            label="Категорія"
            onChange={ (e) => onFilterChange(e.target.value) }
          >
            {
              menuOptions.map((menu) => (
                <MenuItem key={ menu } value={ menu }>
                  { menu === 'all' ? 'Всі категорії' : menu }
                </MenuItem>
              ))
            }
          </Select>
        </FormControl>
      </Box>

      <TableContainer component={ Paper } sx={ { maxHeight: 500 } }>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              {
                columns.map((col) => (
                  <TableCell key={ col.field } align={ col.align || 'left' }>
                    <TableSortLabel
                      active={ sortField === col.field }
                      direction={ sortField === col.field ? sortOrder : 'asc' }
                      onClick={ () => onSort(col.field) }
                    >
                      { col.label }
                    </TableSortLabel>
                  </TableCell>
                ))
              }
            </TableRow>
          </TableHead>
          <TableBody>
            {
              dishes.map((dish) => (
                <TableRow
                  key={ dish.dishId }
                  sx={
                    {
                      bgcolor: dish.marginPercent < 25 ? 'error.light' : 'inherit',
                      '&:hover': { bgcolor: 'action.hover' },
                    }
                  }
                >
                  <TableCell>
                    <Box>
                      <Typography variant="body2" fontWeight="medium">
                        { dish.dishTitle }
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        { dish.menuTitle }
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell align="right">{ formatCurrency(dish.price) }</TableCell>
                  <TableCell align="right">{ formatCurrency(dish.cost) }</TableCell>
                  <TableCell align="right">{ formatCurrency(dish.margin) }</TableCell>
                  <TableCell align="right">
                    <Chip
                      label={ `${dish.marginPercent.toFixed(0)}%` }
                      color={ getMarginColor(dish.marginPercent) }
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">{ dish.salesCount }</TableCell>
                  <TableCell align="right">
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      color={ dish.totalProfit > 0 ? 'success.main' : 'error.main' }
                    >
                      { formatCurrency(dish.totalProfit) }
                    </Typography>
                  </TableCell>
                </TableRow>
              ))
            }
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};
