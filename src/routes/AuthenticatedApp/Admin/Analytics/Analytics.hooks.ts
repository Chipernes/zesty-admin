import { useMemo } from 'react';
import { OrderStatus } from '../../../../generated/zesty.types.ts';
import useGetAllOrders from '../../../../basics/graphql/queries/orders/getAllOrders.ts';
import useGetAllDishes from '../../../../basics/graphql/queries/dishes/getAllDishes.ts';
import useGetAllStaff from '../../../../basics/graphql/queries/staff/getAllStaff.ts';
import useGetAllTables from '../../../../basics/graphql/queries/tables/getAllTables.ts';

export const useAnalyticsData = () => {
  const { data: orders, loading: ordersLoading } = useGetAllOrders();
  const { data: dishes, loading: dishesLoading } = useGetAllDishes();
  const { data: staff, loading: staffLoading } = useGetAllStaff();
  const { data: tables, loading: tablesLoading } = useGetAllTables();

  const loading = ordersLoading || dishesLoading || staffLoading || tablesLoading;

  const stats = useMemo(() => {
    const totalOrders = orders.length;
    const completedOrders = orders.filter((o) => o.status === OrderStatus.COMPLETED).length;
    const totalRevenue = orders
      .filter((o) => o.status === OrderStatus.COMPLETED)
      .reduce((sum, o) => sum + (o.totalPrice || 0), 0);
    const averageCheck = completedOrders > 0 ? totalRevenue / completedOrders : 0;

    return {
      totalOrders,
      completedOrders,
      totalRevenue,
      averageCheck,
      totalDishes: dishes.length,
      totalStaff: staff.length,
      totalTables: tables.length,
    };
  }, [orders, dishes, staff, tables]);

  const ordersByStatus = useMemo(() => {
    const statusCounts: Record<string, number> = {};
    orders.forEach((order) => {
      statusCounts[order.status] = (statusCounts[order.status] || 0) + 1;
    });
    return Object.entries(statusCounts).map(([status, count]) => ({
      id: status,
      value: count,
      label: getStatusLabel(status as OrderStatus),
    }));
  }, [orders]);

  const revenueByDay = useMemo(() => {
    const dailyRevenue: Record<string, number> = {};
    orders
      .filter((o) => o.status === OrderStatus.COMPLETED)
      .forEach((order) => {
        const date = new Date(order.created).toLocaleDateString('uk-UA');
        dailyRevenue[date] = (dailyRevenue[date] || 0) + (order.totalPrice || 0);
      });

    const sortedDates = Object.keys(dailyRevenue).sort((a, b) =>
      new Date(a.split('.').reverse().join('-')).getTime() -
      new Date(b.split('.').reverse().join('-')).getTime(),
    );

    return sortedDates.slice(-7).map((date) => ({
      date,
      revenue: dailyRevenue[date],
    }));
  }, [orders]);

  return {
    loading,
    stats,
    ordersByStatus,
    revenueByDay,
    orders,
  };
};

const getStatusLabel = (status: OrderStatus): string => {
  const labels: Record<OrderStatus, string> = {
    [OrderStatus.OPEN]: 'Відкрито',
    [OrderStatus.IN_PROGRESS]: 'В роботі',
    [OrderStatus.COMPLETED]: 'Завершено',
    [OrderStatus.CANCELLED]: 'Скасовано',
  };
  return labels[status] || status;
};
