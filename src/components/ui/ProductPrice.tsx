import type { Product } from '../../types/product';
import { formatCurrency } from '../../utils/currency';
import { getProductPrice, hasDiscount } from '../../utils/pricing';

import styles from './ProductPrice.module.css';

interface ProductPriceProps {
  product: Pick<Product, 'price' | 'discountedPrice'>;
}

export default function ProductPrice({ product }: ProductPriceProps) {
  return (
    <div className={styles.prices}>
      <span className={styles.current}>
        {formatCurrency(getProductPrice(product))}
      </span>

      {hasDiscount(product) && (
        <s className={styles.original}>{formatCurrency(product.price)}</s>
      )}
    </div>
  );
}
