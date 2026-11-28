import type { CartItem } from './cart';

export interface CompletedOrder {
  items: CartItem[];
  total: number;
}
