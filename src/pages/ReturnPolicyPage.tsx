import { Link } from 'react-router';
import styles from './InformationPage.module.css';

export default function ReturnPolicyPage() {
  return (
    <article className={styles.page}>
      <h1>Return Policy</h1>

      <section>
        <h2>Returns</h2>
        <p>
          ShopIT is a demonstration online shop. No physical products are
          shipped, and no real payments are processed.
        </p>
      </section>

      <section>
        <h2>Questions about your order?</h2>
        <p>
          Visit our <Link to="/contact">contact page</Link> to explore our
          customer service form.
        </p>
      </section>

      <Link to="/" className={styles.button}>
        Continue shopping
      </Link>
    </article>
  );
}
