import { Link, useLocation } from 'react-router';

import type { CompletedOrder } from '../types/order';

import styles from './CheckoutSuccessPage.module.css';

interface ConfirmationState {
  order: CompletedOrder;
}

export default function CheckoutSuccessPage() {
  const location = useLocation();
  const state = location.state as ConfirmationState | null;
  const order = state?.order;

  if (!order) {
    return (
      <section className={styles.page}>
        <div className={styles.panel}>
          <h1>No completed order found</h1>

          <Link to="/" className={styles.button}>
            Continue shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <div className={styles.panel}>
        <div className={styles.intro}>
          <span
            className={`material-symbols-outlined ${styles.icon}`}
            aria-hidden="true"
          >
            check_circle
          </span>

          <p className={styles.status}>Order complete</p>

          <div className={styles.message}>
            <h1>Thank you for your order.</h1>

            <p>
              We’ll let you know as soon as your order has been shipped out.
            </p>
          </div>
        </div>

        <ul className={styles.products} aria-label="Purchased products">
          {order.items.map((item) => (
            <li key={item.id}>
              <img
                src={item.image.url}
                alt={item.image.alt}
                className={styles.image}
              />
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <p>Forgot something?</p>

          <Link to="/" className={styles.button}>
            Continue shopping
          </Link>
        </div>
      </div>
    </section>
  );
}
