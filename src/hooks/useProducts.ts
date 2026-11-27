import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../services/products';

export function useProducts() {
  return useQuery({
    queryKey: ['products', 'list'],
    queryFn: ({ signal }) => getProducts(signal),
  });
}
