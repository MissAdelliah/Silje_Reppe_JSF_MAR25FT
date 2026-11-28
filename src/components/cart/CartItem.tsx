import { Link } from 'react-router';

import type { CartItem as CartItemData } from '../../types/cart';

import ProductPrice from '../ui/ProductPrice';
import QuantitySelector from '../ui/QuantitySelector';

import styles from './Cart.module.css';

interface CartItemProps {
  item: CartItemData;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
}

export default function CartItem({
  item,
  onQuantityChange,
  onRemove,
}: CartItemProps) {
  return (
    <article className={styles.item}>
      <Link to={`/products/${item.id}`} className={styles.imageLink}>
        <img
          src={item.image.url}
          alt={item.image.alt}
          className={styles.image}
        />
      </Link>

      <div className={styles.itemContent}>
        <div className={styles.itemHeader}>
          <h2>
            <Link to={`/products/${item.id}`}>{item.title}</Link>
          </h2>

          <button
            type="button"
            className={styles.remove}
            aria-label={`Remove ${item.title} from cart`}
            onClick={onRemove}
          >
            Remove
          </button>
        </div>

        <ProductPrice product={item} />

        <div className={styles.quantity}>
          <span>Quantity: {item.quantity}</span>

          <QuantitySelector
            quantity={item.quantity}
            onChange={onQuantityChange}
          />
        </div>
      </div>
    </article>
  );
}
