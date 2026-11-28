import { Link } from 'react-router';

import styles from './Cart.module.css';

export default function EmptyCart() {
  return (
    <section className={styles.empty}>
      <h2>Your Cart Is Empty.</h2>

      <Link to="/" className={styles.action}>
        Explore products
      </Link>
    </section>
  );
}
