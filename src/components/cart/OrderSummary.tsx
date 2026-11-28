import type { CartItem } from '../../types/cart';
import { getCartTotals } from '../../utils/cartTotals';
import { getProductPrice } from '../../utils/pricing';
import { formatCurrency } from '../../utils/currency';
import styles from './OrderSummary.module.css';

interface OrderSummaryProps {
  items: CartItem[];
}

export default function OrderSummary({ items }: OrderSummaryProps) {
  const { subtotal } = getCartTotals(items);

  return (
    <aside className={styles.summary}>
      <h2>Summary</h2>

      <div className={styles.panel}>
        <ul className={styles.items}>
          {items.map((item) => (
            <li key={item.id} className={styles.item}>
              <img
                src={item.image.url}
                alt={item.image.alt}
                className={styles.image}
              />

              <div className={styles.details}>
                <h3>{item.title}</h3>

                <p>
                  {item.quantity} × {formatCurrency(getProductPrice(item))}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.total}>
          <span>Total</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
      </div>
    </aside>
  );
}
