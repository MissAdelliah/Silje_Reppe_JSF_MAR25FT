import toast from 'react-hot-toast';
import { useCartStore } from '../stores/cartStore';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import EmptyCart from '../components/cart/EmptyCart';
import styles from './CartPage.module.css';

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <h1>Your Cart</h1>
        <span>Items: {itemCount}</span>
      </div>

      {items.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className={styles.layout}>
          <section aria-label="Shopping cart products">
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onQuantityChange={(quantity) =>
                  updateQuantity(item.id, quantity)
                }
                onRemove={() => {
                  removeItem(item.id);
                  toast(`${item.title} removed from your bag.`);
                }}
              />
            ))}
          </section>

          <CartSummary items={items} />
        </div>
      )}
    </div>
  );
}
