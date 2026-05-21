import { Refresh as RefreshIcon, Add as AddIcon } from '@mui/icons-material';
import {
  Box,
  IconButton,
  Tooltip,
  Paper,
  Typography,
  Button,
} from '@mui/material';

type BarFilterBarProps = {
  onRefresh: () => void;
  onNewOrder: () => void;
};

const BarFilterBar = ({ onRefresh, onNewOrder }: BarFilterBarProps) => (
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
    <Button
      variant="contained"
      startIcon={ <AddIcon /> }
      onClick={ onNewOrder }
      sx={
        {
          background: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
          fontWeight: 600,
          px: 3,
          '&:hover': {
            background: 'linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%)',
          },
        }
      }
    >
      Нове замовлення
    </Button>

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
