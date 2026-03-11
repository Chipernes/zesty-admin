import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Box, Typography, Chip, Button } from '@mui/material';
import { useState } from 'react';
import { OrderDish, OrderDishStatus } from '../../generated/zesty.types.ts';
import { KanbanColumn as KanbanColumnType } from '../../routes/AuthenticatedApp/Kitchen/Kitchen.types.ts';
import KitchenDishCard from './KitchenDishCard.tsx';

const ITEMS_PER_LOAD = 6;

type KanbanColumnProps = {
  column: KanbanColumnType;
  onAdvanceStatus: (dishId: string, currentStatus: OrderDishStatus) => void;
  onOpenAssignCook: (dish: OrderDish) => void;
};

const KanbanColumn = ({ column, onAdvanceStatus, onOpenAssignCook }: KanbanColumnProps) => {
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
          backgroundColor: '#fff',
          borderRadius: '12px',
          display: 'flex',
          flexDirection: 'column',
          minHeight: '60vh',
          maxHeight: 'calc(100vh - 220px)',
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        }
      }
    >
      { /* Column header */ }
      <Box
        sx={
          {
            borderTop: `4px solid ${column.color}`,
            borderRadius: '12px 12px 0 0',
            p: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            borderBottom: '1px solid #e5e7eb',
          }
        }
      >
        <Typography
          variant="h6"
          sx={ { fontWeight: 700 } }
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
            }
          }
        />
      </Box>

      { /* Scrollable card list */ }
      <Box
        sx={
          {
            flex: 1,
            overflowY: 'auto',
            p: 1.5,
          }
        }
      >
        {
          column.items.length === 0 ? (
            <Box sx={ { textAlign: 'center', py: 4 } }>
              <Typography variant="body2" color="text.secondary">
                Немає страв
              </Typography>
            </Box>
          ) : (
            <>
              {
                visibleItems.map((orderDish) => (
                  <KitchenDishCard
                    key={ orderDish._id }
                    orderDish={ orderDish }
                    onAdvanceStatus={ onAdvanceStatus }
                    onOpenAssignCook={ onOpenAssignCook }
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
                    sx={ { mt: 1, color: 'text.secondary' } }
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

export default KanbanColumn;
