import { OrderDish } from '../../../generated/zesty.types';

type OrderDishesResponse = {
  findAllOrderDishes: OrderDish[];
};

export const getOrderDishes = (orderDishesData: OrderDishesResponse | undefined, orderId: string): OrderDish[] => {
  if (!orderDishesData?.findAllOrderDishes) return [];
  return orderDishesData.findAllOrderDishes.filter(
    (od: OrderDish) => od.order._id === orderId,
  );
};
