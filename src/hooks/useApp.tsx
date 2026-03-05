import { useCallback, useEffect, useState } from 'react';
import type { APIResponse, Cart } from '../types/type.tsx';
import getDashboard from '../fetchers/getDashboard.tsx';

const useApp = () => {
  const [data, setData] = useState<{
    groupedCart: Record<number, { carts: Cart[]; totalSpending: number }>;
  } | null>(null);

  const [isError, setIsError] = useState(false);

  const processData = useCallback(
    (
      data: APIResponse,
    ): {
      groupedCart: Record<number, { carts: Cart[]; totalSpending: number }>;
    } => {
      // Foreach card, check its userId then add it to the groupedCart
      const groupedCart: Record<number, { carts: Cart[]; totalSpending: number }> = data.carts.reduce(
        (acc, cart) => {
          const userId = cart.userId;

          if (!acc[userId]) {
            acc[userId] = {
              carts: [],
              totalSpending: 0,
            };
          }

          acc[userId]['carts'].push(cart);
          acc[userId]['totalSpending'] += cart.total;

          return acc;
        },
        {} as Record<number, { carts: Cart[]; totalSpending: number }>,
      );

      // Look for top 5 spenders
      const sortedGroupedCart: Record<number, { carts: Cart[]; totalSpending: number }> = Object.keys(groupedCart)
        .sort((a, b) => groupedCart[Number(b)].totalSpending - groupedCart[Number(a)].totalSpending)
        .slice(0, 5)
        .map((userId) => groupedCart[Number(userId)]);

      return { groupedCart: sortedGroupedCart };
    },
    [],
  );

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await getDashboard();
        if (response) {
          const processedData = processData(response);
          setData(processedData);
        }
      } catch {
        setIsError(true);
      }
    };

    fetchDashboardData();
  }, [processData]);

  return { data, isError };
};

export default useApp;
