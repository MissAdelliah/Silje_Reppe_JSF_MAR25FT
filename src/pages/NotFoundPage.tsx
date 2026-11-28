import { Link } from 'react-router';
import styles from './InformationPage.module.css';

export default function NotFoundPage() {
  return (
    <article className={styles.page}>
      <h1>Page not found</h1>

      <p>Sorry, we couldn't find the page you were looking for.</p>

      <Link to="/" className={styles.button}>
        Continue shopping
      </Link>
    </article>
  );
}
