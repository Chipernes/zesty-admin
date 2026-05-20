import { AccessTime as TimeIcon, Person as PersonIcon, Undo as UndoIcon } from '@mui/icons-material';
import { Box, Typography, Button, Chip, IconButton, Tooltip } from '@mui/material';
import { OrderDish, OrderDishStatus } from '../../generated/zesty.types.ts';
import { getTimeSinceOrdered, getActionLabel, getRevertLabel } from '../../routes/AuthenticatedApp/Kitchen/Kitchen.utils.ts';

type KitchenDishCardProps = {
  orderDish: OrderDish;
  onAdvanceStatus: (dishId: string, currentStatus: OrderDishStatus) => void;
  onRevertStatus: (dishId: string, currentStatus: OrderDishStatus) => void;
  onOpenAssignCook: (dish: OrderDish) => void;
};

const KitchenDishCard = ({ orderDish, onAdvanceStatus, onRevertStatus, onOpenAssignCook }: KitchenDishCardProps) => {
  const actionLabel = getActionLabel(orderDish.status);
  const revertLabel = getRevertLabel(orderDish.status);
  const timeSince = getTimeSinceOrdered(orderDish.created);
  const isUrgent = new Date().getTime() - new Date(orderDish.created).getTime() > 15 * 60000;

  const handleActionClick = () => {
    if (orderDish.status === OrderDishStatus.PENDING) {
      onOpenAssignCook(orderDish);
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
        orderDish.staff && orderDish.status !== OrderDishStatus.PENDING && (
          <Box sx={ { display: 'flex', alignItems: 'center', gap: 1, mb: 2 } }>
            <PersonIcon sx={ { fontSize: 16, color: '#16a34a' } } />
            <Typography variant="body2" sx={ { color: '#16a34a', fontWeight: 500 } }>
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
                  ...(orderDish.status === OrderDishStatus.PENDING
                    ? {
                      background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)',
                      },
                    }
                    : {
                      background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #15803d 0%, #16a34a 100%)',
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

export default KitchenDishCard;
