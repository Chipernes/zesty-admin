import {
  Visibility as ViewIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  TableRestaurant as TableIcon,
  Person as PersonIcon,
  AttachMoney as MoneyIcon,
} from '@mui/icons-material';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  IconButton,
  Box,
  Tooltip,
} from '@mui/material';
import { OrderCardProps } from './OrderCard.types.ts';
import { getStatusColor, getStatusLabel, formatDate } from './OrderCard.utils.ts';

const OrderCard = ({ order, onViewDetails, onEdit, onDelete }: OrderCardProps) => {
  return (
    <Card
      className="hover:shadow-lg transition-shadow cursor-pointer"
      onClick={ onViewDetails }
    >
      <CardContent>
        { /* Status Badge */ }
        <Box className="flex justify-between items-start mb-3">
          <Chip
            label={ getStatusLabel(order.status) }
            color={ getStatusColor(order.status) }
            size="small"
          />
          <Typography variant="caption" color="text.secondary">
            { formatDate(order.created) }
          </Typography>
        </Box>

        { /* Order ID */ }
        <Typography variant="h6" className="mb-2 font-semibold">
          Order #{ order._id.slice(-6) }
        </Typography>

        { /* Table Info */ }
        <Box className="flex items-center gap-1 mb-2">
          <TableIcon fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            { order.table.name } (Table { order.table.number })
          </Typography>
        </Box>

        { /* Staff Info */ }
        <Box className="flex items-center gap-1 mb-2">
          <PersonIcon fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            { order.staff.firstName } { order.staff.lastName }
          </Typography>
        </Box>

        { /* Total Price */ }
        <Box className="flex items-center gap-1 mt-3">
          <MoneyIcon fontSize="small" color="success" />
          <Typography variant="h6" color="success.main" className="font-bold">
            { order.totalPrice.toFixed(2) }
          </Typography>
        </Box>

        { /* Payment Method */ }
        <Typography variant="caption" color="text.secondary" className="mt-1 block">
          Payment: { order.paymentMethod }
        </Typography>
      </CardContent>

      <CardActions className="justify-end px-4 pb-3">
        <Tooltip title="View Details">
          <IconButton
            size="small"
            color="primary"
            onClick={
              (e) => {
                e.stopPropagation();
                onViewDetails();
              }
            }
          >
            <ViewIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Edit Order">
          <IconButton
            size="small"
            color="primary"
            onClick={
              (e) => {
                e.stopPropagation();
                onEdit();
              }
            }
          >
            <EditIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete Order">
          <IconButton
            size="small"
            color="error"
            onClick={
              (e) => {
                e.stopPropagation();
                onDelete();
              }
            }
          >
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
};

export default OrderCard;
