import { Link } from 'react-router';

import type { CartItem } from '../../types/cart';
import { getCartTotals } from '../../utils/cartTotals';
import { formatCurrency } from '../../utils/currency';

import styles from './Cart.module.css';

interface CartSummaryProps {
  items: CartItem[];
}

export default function CartSummary({ items }: CartSummaryProps) {
  const { originalTotal, discount, subtotal } = getCartTotals(items);

  return (
    <aside className={styles.summary}>
      <h2>Bag Summary</h2>

      <div className={styles.summaryPanel}>
        <dl className={styles.totals}>
          <div className={styles.totalRow}>
            <dt>Products</dt>
            <dd>{formatCurrency(originalTotal)}</dd>
          </div>

          {discount > 0 && (
            <div className={styles.totalRow}>
              <dt>Discount</dt>
              <dd>−{formatCurrency(discount)}</dd>
            </div>
          )}

          <div className={`${styles.totalRow} ${styles.subtotal}`}>
            <dt>Subtotal</dt>
            <dd>{formatCurrency(subtotal)}</dd>
          </div>
        </dl>

        <Link to="/checkout" className={styles.action}>
          Checkout
        </Link>

        <p className={styles.information}>
          <span className="material-symbols-outlined" aria-hidden="true">
            info
          </span>
          Your bag is saved on this device until you complete checkout or remove
          your products.
        </p>
      </div>
    </aside>
  );
}
