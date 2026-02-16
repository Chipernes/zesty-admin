import {
  Edit as EditIcon,
  AccessTime as TimeIcon,
  TableRestaurant as TableIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import {
  Box,
  Typography,
  Button,
  Chip,
  IconButton,
  Tooltip,
} from '@mui/material';
import { OrderDish, OrderDishStatus } from '../../generated/zesty.types.ts';
import { getTimeSinceOrdered, getActionLabel, getSectionLabel } from '../../routes/AuthenticatedApp/Kitchen/Kitchen.utils.ts';

type KitchenDishCardProps = {
  orderDish: OrderDish;
  onAdvanceStatus: (dishId: string, currentStatus: OrderDishStatus) => void;
  onOpenAssignCook: (dish: OrderDish) => void;
};

const getActionColor = (status: OrderDishStatus): 'warning' | 'success' => {
  if (status === OrderDishStatus.PENDING) return 'warning';
  return 'success';
};

const KitchenDishCard = ({ orderDish, onAdvanceStatus, onOpenAssignCook }: KitchenDishCardProps) => {
  const actionLabel = getActionLabel(orderDish.status);
  const timeSince = getTimeSinceOrdered(orderDish.created);
  const isUrgent = new Date().getTime() - new Date(orderDish.created).getTime() > 15 * 60000;

  const table = orderDish.order?.table;
  const cook = orderDish.staff;

  return (
    <Box
      sx={
        {
          backgroundColor: '#f9fafb',
          border: '1px solid #e5e7eb',
          borderRadius: '8px',
          p: 2,
          mb: 1.5,
          '&:hover': { boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
          transition: 'box-shadow 0.2s',
        }
      }
    >
      { /* Dish name + quantity */ }
      <Box className="flex justify-between items-start mb-2">
        <Typography variant="subtitle1" sx={ { fontWeight: 700 } }>
          { orderDish.dish?.title }
        </Typography>
        <Chip
          label={ `x${orderDish.quantity}` }
          size="small"
          sx={ { fontWeight: 600 } }
        />
      </Box>

      { /* Table info */ }
      {
        table && (
          <Box className="flex items-center gap-1 mb-1.5">
            <TableIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              Стіл #{ table.number } — { table.name }
            </Typography>
            <Chip
              label={ getSectionLabel(table.section) }
              size="small"
              variant="outlined"
              sx={ { ml: 1, height: 20, fontSize: '0.7rem' } }
            />
          </Box>
        )
      }

      { /* Assigned cook */ }
      <Box className="flex items-center gap-1 mb-1.5">
        <PersonIcon fontSize="small" color="action" />
        <Typography
          variant="body2"
          color={ cook ? 'text.primary' : 'text.disabled' }
        >
          { cook ? `${cook.firstName} ${cook.lastName}` : 'Не призначено' }
        </Typography>
        <Tooltip title="Призначити кухаря">
          <IconButton
            size="small"
            onClick={ () => onOpenAssignCook(orderDish) }
            sx={ { ml: 0.5 } }
          >
            <EditIcon sx={ { fontSize: 14 } } />
          </IconButton>
        </Tooltip>
      </Box>

      { /* Time since ordered */ }
      <Box className="flex items-center gap-1 mb-2">
        <TimeIcon
          fontSize="small"
          sx={ { color: isUrgent ? '#d97706' : undefined } }
          color={ isUrgent ? undefined : 'action' }
        />
        <Typography
          variant="body2"
          sx={
            {
              color: isUrgent ? '#d97706' : undefined,
              fontWeight: isUrgent ? 600 : 400,
            }
          }
          color={ isUrgent ? undefined : 'text.secondary' }
        >
          { timeSince }
        </Typography>
      </Box>

      { /* Action button */ }
      {
        actionLabel && (
          <Button
            variant="contained"
            size="small"
            fullWidth
            color={ getActionColor(orderDish.status) }
            onClick={ () => onAdvanceStatus(orderDish._id, orderDish.status) }
            sx={ { fontWeight: 600, textTransform: 'none' } }
          >
            { actionLabel }
          </Button>
        )
      }
    </Box>
  );
};

export default KitchenDishCard;
