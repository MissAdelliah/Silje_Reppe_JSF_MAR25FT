import type { Product } from '../../types/product';
import { getDiscountPercentage, hasDiscount } from '../../utils/pricing';

import styles from './DiscountBadge.module.css';

interface DiscountBadgeProps {
  product: Pick<Product, 'price' | 'discountedPrice'>;
}

export default function DiscountBadge({ product }: DiscountBadgeProps) {
  if (!hasDiscount(product)) {
    return null;
  }

  return (
    <span className={styles.badge}>-{getDiscountPercentage(product)}%</span>
  );
}
