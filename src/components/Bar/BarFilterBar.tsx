import { Refresh as RefreshIcon } from '@mui/icons-material';
import {
  Box,
  IconButton,
  Tooltip,
  Paper,
  Typography,
} from '@mui/material';

type BarFilterBarProps = {
  onRefresh: () => void;
};

const BarFilterBar = ({ onRefresh }: BarFilterBarProps) => (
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
    <Typography variant="body2" sx={ { color: '#64748b' } }>
      Замовлення напоїв оновлюються автоматично
    </Typography>

    <Box sx={ { flexGrow: 1 } } />

    <Tooltip title="Оновити">
      <IconButton
        onClick={ onRefresh }
        sx={
            {
              color: '#8b5cf6',
              backgroundColor: '#f5f3ff',
              '&:hover': { backgroundColor: '#ede9fe' },
            }
          }
      >
        <RefreshIcon />
      </IconButton>
    </Tooltip>
  </Paper>
);

export default BarFilterBar;
