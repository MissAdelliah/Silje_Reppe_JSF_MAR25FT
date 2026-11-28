import { Link } from 'react-router';
import styles from './InformationPage.module.css';

export default function TermsPage() {
  return (
    <article className={styles.page}>
      <h1>Terms &amp; Conditions</h1>

      <section>
        <h2>About ShopIT</h2>
        <p>
          ShopIT is an educational e-commerce project developed as part of a
          Front-end Development course.
        </p>
      </section>

      <section>
        <h2>Products and pricing</h2>
        <p>
          Product information, images and prices are provided by the Noroff
          Online Shop API. Prices are displayed in Norwegian kroner.
        </p>
      </section>

      <section>
        <h2>Orders and payments</h2>
        <p>
          All orders and payments are simulated. No actual transactions or
          deliveries take place.
        </p>
      </section>

      <section>
        <h2>Shopping cart</h2>
        <p>Cart contents are stored locally on your device for convenience.</p>
      </section>

      <Link to="/" className={styles.button}>
        Continue shopping
      </Link>
    </article>
  );
}
