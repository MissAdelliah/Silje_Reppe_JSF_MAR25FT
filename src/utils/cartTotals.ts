import type { CartItem } from '../types/cart';
import { getProductPrice } from './pricing';

export function getCartTotals(items: CartItem[]) {
  const originalAmount = items.reduce(
    (total, item) => total + Math.round(item.price * 100) * item.quantity,
    0,
  );

  const discountedAmount = items.reduce(
    (total, item) =>
      total + Math.round(getProductPrice(item) * 100) * item.quantity,
    0,
  );

  return {
    originalTotal: originalAmount / 100,
    discount: (originalAmount - discountedAmount) / 100,
    subtotal: discountedAmount / 100,
  };
}
