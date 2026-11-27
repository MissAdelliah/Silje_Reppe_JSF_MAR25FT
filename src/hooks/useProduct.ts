import { useQuery, skipToken } from '@tanstack/react-query';
import { getProduct } from '../services/products';

export function useProduct(id: string | undefined) {
  return useQuery({
    queryKey: ['products', 'detail', id],
    queryFn: id ? ({ signal }) => getProduct(id, signal) : skipToken,
  });
}
