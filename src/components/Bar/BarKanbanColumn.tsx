import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Box, Typography, Chip, Button } from '@mui/material';
import { useState } from 'react';
import { OrderDish, OrderDishStatus } from '../../generated/zesty.types.ts';
import { KanbanColumn as KanbanColumnType } from '../../routes/AuthenticatedApp/Bar/Bar.types.ts';
import BarDrinkCard from './BarDrinkCard.tsx';

const ITEMS_PER_LOAD = 6;

type BarKanbanColumnProps = {
  column: KanbanColumnType;
  onAdvanceStatus: (dishId: string, currentStatus: OrderDishStatus) => void;
  onRevertStatus: (dishId: string, currentStatus: OrderDishStatus) => void;
  onOpenAssignBartender: (dish: OrderDish) => void;
};

const BarKanbanColumn = ({ column, onAdvanceStatus, onRevertStatus, onOpenAssignBartender }: BarKanbanColumnProps) => {
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_LOAD);

  const visibleItems = column.items.slice(0, visibleCount);
  const hasMore = column.items.length > visibleCount;
  const remainingCount = column.items.length - visibleCount;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + ITEMS_PER_LOAD);
  };

  return (
    <Box
      sx={
        {
          backgroundColor: '#ffffff',
          borderRadius: 3,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '60vh',
          maxHeight: 'calc(100vh - 240px)',
          border: '1px solid #e2e8f0',
          overflow: 'hidden',
        }
      }
    >
      <Box
        sx={
          {
            borderTop: `4px solid ${column.color}`,
            p: 2.5,
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            borderBottom: '1px solid #f1f5f9',
            backgroundColor: '#fafafa',
          }
        }
      >
        <Typography
          variant="h6"
          sx={
            {
              fontWeight: 600,
              color: '#1e293b',
              fontSize: '1rem',
            }
          }
        >
          { column.title }
        </Typography>
        <Chip
          label={ column.items.length }
          size="small"
          sx={
            {
              backgroundColor: column.color,
              color: '#fff',
              fontWeight: 700,
              minWidth: 28,
              height: 24,
              fontSize: '0.8rem',
            }
          }
        />
      </Box>

      <Box
        sx={
          {
            flex: 1,
            overflowY: 'auto',
            p: 2,
            backgroundColor: '#f8fafc',
          }
        }
      >
        {
          column.items.length === 0 ? (
            <Box
              sx={
                {
                  textAlign: 'center',
                  py: 6,
                  color: '#94a3b8',
                }
              }
            >
              <Typography variant="body2">
                Немає напоїв
              </Typography>
            </Box>
          ) : (
            <>
              {
                visibleItems.map((orderDish) => (
                  <BarDrinkCard
                    key={ orderDish._id }
                    orderDish={ orderDish }
                    onAdvanceStatus={ onAdvanceStatus }
                    onRevertStatus={ onRevertStatus }
                    onOpenAssignBartender={ onOpenAssignBartender }
                  />
                ))
              }
              {
                hasMore && (
                  <Button
                    fullWidth
                    variant="text"
                    onClick={ handleLoadMore }
                    startIcon={ <ExpandMoreIcon /> }
                    sx={
                      {
                        mt: 1,
                        py: 1,
                        color: '#64748b',
                        fontWeight: 500,
                        borderRadius: 2,
                        '&:hover': {
                          backgroundColor: '#e2e8f0',
                        },
                      }
                    }
                  >
                    { `Показати ще (${remainingCount})` }
                  </Button>
                )
              }
            </>
          )
        }
      </Box>
    </Box>
  );
};

export default BarKanbanColumn;
