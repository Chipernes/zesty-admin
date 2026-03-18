import {
  Visibility as ViewIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  TableRestaurant as TableIcon,
  Person as PersonIcon,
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
import { OrderPaymentMethod } from '../../../generated/zesty.types.ts';
import { OrderCardProps } from './OrderCard.types.ts';
import { getStatusColor, getStatusLabel, formatDate } from './OrderCard.utils.ts';

const OrderCard = ({ order, onViewDetails, onEdit, onDelete }: OrderCardProps) => {
  return (
    <Card
      onClick={ onViewDetails }
      sx={
        {
          cursor: 'pointer',
          borderRadius: 3,
          border: '1px solid #e2e8f0',
          boxShadow: 'none',
          transition: 'all 0.2s ease',
          '&:hover': {
            borderColor: '#cbd5e1',
            boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
            transform: 'translateY(-2px)',
          },
        }
      }
    >
      <CardContent sx={ { p: 2.5 } }>
        <Box sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 } }>
          <Chip
            label={ getStatusLabel(order.status) }
            color={ getStatusColor(order.status) }
            size="small"
            sx={ { fontWeight: 600, borderRadius: 1.5 } }
          />
          <Typography variant="caption" sx={ { color: '#94a3b8' } }>
            { formatDate(order.created) }
          </Typography>
        </Box>

        <Typography
          variant="h6"
          sx={
            {
              mb: 2,
              fontWeight: 700,
              color: '#1e293b',
              fontSize: '1rem',
            }
          }
        >
          Замовлення #{ order._id.slice(-6).toUpperCase() }
        </Typography>

        <Box sx={ { display: 'flex', alignItems: 'center', gap: 1, mb: 1 } }>
          <TableIcon sx={ { fontSize: 18, color: '#94a3b8' } } />
          <Typography variant="body2" sx={ { color: '#64748b' } }>
            { order.table.name } (Стіл { order.table.number })
          </Typography>
        </Box>

        <Box sx={ { display: 'flex', alignItems: 'center', gap: 1, mb: 2.5 } }>
          <PersonIcon sx={ { fontSize: 18, color: '#94a3b8' } } />
          <Typography variant="body2" sx={ { color: '#64748b' } }>
            { order.staff.firstName } { order.staff.lastName }
          </Typography>
        </Box>

        <Box
          sx={
            {
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              pt: 2,
              borderTop: '1px solid #f1f5f9',
            }
          }
        >
          <Box>
            <Typography variant="caption" sx={ { color: '#94a3b8' } }>
              Сума
            </Typography>
            <Typography
              variant="h6"
              sx={
                {
                  fontWeight: 700,
                  color: '#16a34a',
                  lineHeight: 1,
                }
              }
            >
              { order.totalPrice.toFixed(2) } грн
            </Typography>
          </Box>
          <Chip
            label={
              order.paymentMethod === OrderPaymentMethod.CARD
                ? 'Картка' : order.paymentMethod === OrderPaymentMethod.CASH ? 'Готівка' : 'Змішана'
            }
            size="small"
            variant="outlined"
            sx={
              {
                fontSize: '0.7rem',
                height: 24,
                color: '#64748b',
                borderColor: '#e2e8f0',
              }
            }
          />
        </Box>
      </CardContent>

      <CardActions
        sx={
          {
            justifyContent: 'flex-end',
            px: 2,
            pb: 2,
            pt: 0,
            gap: 0.5,
          }
        }
      >
        <Tooltip title="Переглянути">
          <IconButton
            size="small"
            onClick={
              (e) => {
                e.stopPropagation();
                onViewDetails();
              }
            }
            sx={
              {
                color: '#64748b',
                '&:hover': {
                  color: '#16a34a',
                  backgroundColor: '#f0fdf4',
                },
              }
            }
          >
            <ViewIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Редагувати">
          <IconButton
            size="small"
            onClick={
              (e) => {
                e.stopPropagation();
                onEdit();
              }
            }
            sx={
              {
                color: '#64748b',
                '&:hover': {
                  color: '#3b82f6',
                  backgroundColor: '#eff6ff',
                },
              }
            }
          >
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Видалити">
          <IconButton
            size="small"
            onClick={
              (e) => {
                e.stopPropagation();
                onDelete();
              }
            }
            sx={
              {
                color: '#64748b',
                '&:hover': {
                  color: '#ef4444',
                  backgroundColor: '#fef2f2',
                },
              }
            }
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
};

export default OrderCard;
