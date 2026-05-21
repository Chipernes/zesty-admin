import { AccessTime as TimeIcon, Person as PersonIcon, Undo as UndoIcon, LocalBar as BarIcon } from '@mui/icons-material';
import { Box, Typography, Button, Chip, IconButton, Tooltip } from '@mui/material';
import { OrderDish, OrderDishStatus, OrderDishSource } from '../../generated/zesty.types.ts';
import { getTimeSinceOrdered, getActionLabel, getRevertLabel } from '../../routes/AuthenticatedApp/Bar/Bar.utils.ts';

type BarDrinkCardProps = {
  orderDish: OrderDish;
  onAdvanceStatus: (dishId: string, currentStatus: OrderDishStatus) => void;
  onRevertStatus: (dishId: string, currentStatus: OrderDishStatus) => void;
  onOpenAssignBartender: (dish: OrderDish) => void;
};

const BarDrinkCard = ({ orderDish, onAdvanceStatus, onRevertStatus, onOpenAssignBartender }: BarDrinkCardProps) => {
  const isBarOrder = orderDish.source === OrderDishSource.BAR;
  const isReady = orderDish.status === OrderDishStatus.READY;

  const showActionButton = !(isReady && !isBarOrder);
  const actionLabel = showActionButton ? getActionLabel(orderDish.status) : null;
  const revertLabel = getRevertLabel(orderDish.status);
  const timeSince = getTimeSinceOrdered(orderDish.created);
  const isUrgent = new Date().getTime() - new Date(orderDish.created).getTime() > 10 * 60000;

  const handleActionClick = () => {
    if (orderDish.status === OrderDishStatus.PENDING) {
      onOpenAssignBartender(orderDish);
    } else {
      onAdvanceStatus(orderDish._id, orderDish.status);
    }
  };

  const handleRevertClick = () => {
    onRevertStatus(orderDish._id, orderDish.status);
  };

  return (
    <Box
      sx={
        {
          backgroundColor: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: 2.5,
          p: 2,
          mb: 1.5,
          transition: 'all 0.2s ease',
          '&:hover': {
            borderColor: '#cbd5e1',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
          },
        }
      }
    >
      <Box sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 } }>
        <Box sx={ { display: 'flex', alignItems: 'center', gap: 1 } }>
          <Typography
            variant="subtitle1"
            sx={
              {
                fontWeight: 600,
                color: '#1e293b',
                lineHeight: 1.3,
              }
            }
          >
            { orderDish.dish?.title }
          </Typography>
          {
            isBarOrder && (
              <Tooltip title="Пряме замовлення бару">
                <BarIcon sx={ { fontSize: 16, color: '#8b5cf6' } } />
              </Tooltip>
            )
          }
        </Box>
        <Chip
          label={ `x${orderDish.quantity}` }
          size="small"
          sx={
            {
              fontWeight: 700,
              backgroundColor: '#f0fdf4',
              color: '#16a34a',
              border: '1px solid #bbf7d0',
            }
          }
        />
      </Box>

      <Box sx={ { display: 'flex', alignItems: 'center', gap: 1, mb: 1 } }>
        <TimeIcon
          sx={
            {
              fontSize: 16,
              color: isUrgent ? '#d97706' : '#94a3b8',
            }
          }
        />
        <Typography
          variant="body2"
          sx={
            {
              color: isUrgent ? '#d97706' : '#64748b',
              fontWeight: isUrgent ? 600 : 400,
            }
          }
        >
          { timeSince }
        </Typography>
      </Box>

      {
        orderDish.order?.table && (
          <Box sx={ { display: 'flex', alignItems: 'center', gap: 1, mb: 1 } }>
            <Typography variant="body2" sx={ { color: '#64748b' } }>
              { orderDish.order.table.name }
            </Typography>
          </Box>
        )
      }

      {
        orderDish.staff && orderDish.status !== OrderDishStatus.PENDING && (
          <Box sx={ { display: 'flex', alignItems: 'center', gap: 1, mb: 2 } }>
            <PersonIcon sx={ { fontSize: 16, color: '#8b5cf6' } } />
            <Typography variant="body2" sx={ { color: '#8b5cf6', fontWeight: 500 } }>
              { orderDish.staff.firstName } { orderDish.staff.lastName }
            </Typography>
          </Box>
        )
      }

      {
        (!orderDish.staff || orderDish.status === OrderDishStatus.PENDING) && (
          <Box sx={ { mb: 2 } } />
        )
      }

      <Box sx={ { display: 'flex', gap: 1 } }>
        {
          revertLabel && (
            <Tooltip title={ revertLabel }>
              <IconButton
                size="small"
                onClick={ handleRevertClick }
                sx={
                  {
                    border: '1px solid #e2e8f0',
                    borderRadius: 2,
                    color: '#64748b',
                    '&:hover': {
                      backgroundColor: '#f1f5f9',
                      borderColor: '#cbd5e1',
                    },
                  }
                }
              >
                <UndoIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )
        }
        {
          actionLabel && (
            <Button
              variant="contained"
              size="small"
              fullWidth
              onClick={ handleActionClick }
              sx={
                {
                  fontWeight: 600,
                  py: 1,
                  borderRadius: 2,
                  boxShadow: 'none',
                  ...(orderDish.status === OrderDishStatus.PENDING && {
                    background: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%)',
                    },
                  }),
                  ...(orderDish.status === OrderDishStatus.COOKING && {
                    background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #15803d 0%, #16a34a 100%)',
                    },
                  }),
                  ...(orderDish.status === OrderDishStatus.READY && {
                    background: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
                    },
                  }),
                }
              }
            >
              { actionLabel }
            </Button>
          )
        }
      </Box>
    </Box>
  );
};

export default BarDrinkCard;
