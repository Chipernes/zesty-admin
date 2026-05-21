import { OrderDish, OrderDishStatus, TableSection } from '../../../generated/zesty.types.ts';
import { KanbanColumn } from './Bar.types.ts';

export const groupByStatus = (dishes: OrderDish[]): KanbanColumn[] => [
  {
    status: OrderDishStatus.PENDING,
    title: 'Очікує',
    color: '#f59e0b',
    items: dishes.filter((d) => d.status === OrderDishStatus.PENDING),
  },
  {
    status: OrderDishStatus.COOKING,
    title: 'Готується',
    color: '#3b82f6',
    items: dishes.filter((d) => d.status === OrderDishStatus.COOKING),
  },
  {
    status: OrderDishStatus.READY,
    title: 'Готово',
    color: '#10b981',
    items: dishes.filter((d) => d.status === OrderDishStatus.READY),
  },
];

export const getTimeSinceOrdered = (createdDate: string): string => {
  const now = new Date();
  const created = new Date(createdDate);
  const diffMs = now.getTime() - created.getTime();
  const diffMin = Math.floor(diffMs / 60000);

  if (diffMin < 1) return 'щойно';
  if (diffMin < 60) return `${diffMin} хв`;

  const hours = Math.floor(diffMin / 60);
  const mins = diffMin % 60;
  return mins > 0 ? `${hours} год ${mins} хв` : `${hours} год`;
};

export const getNextStatus = (current: OrderDishStatus): OrderDishStatus | null => {
  if (current === OrderDishStatus.PENDING) return OrderDishStatus.COOKING;
  if (current === OrderDishStatus.COOKING) return OrderDishStatus.READY;
  if (current === OrderDishStatus.READY) return OrderDishStatus.SERVED;
  return null;
};

export const getPreviousStatus = (current: OrderDishStatus): OrderDishStatus | null => {
  if (current === OrderDishStatus.COOKING) return OrderDishStatus.PENDING;
  if (current === OrderDishStatus.READY) return OrderDishStatus.COOKING;
  return null;
};

export const getActionLabel = (current: OrderDishStatus): string | null => {
  if (current === OrderDishStatus.PENDING) return 'Почати готувати';
  if (current === OrderDishStatus.COOKING) return 'Готово';
  if (current === OrderDishStatus.READY) return 'Подано';
  return null;
};

export const getRevertLabel = (current: OrderDishStatus): string | null => {
  if (current === OrderDishStatus.COOKING) return 'Повернути';
  if (current === OrderDishStatus.READY) return 'Повернути';
  return null;
};

export const getSectionLabel = (section: TableSection | string): string => {
  const map: Record<string, string> = {
    MAIN_HALL: 'Зал',
    TERRACE: 'Тераса',
    VIP: 'VIP',
    BAR: 'Бар',
  };
  return map[section] || section;
};
