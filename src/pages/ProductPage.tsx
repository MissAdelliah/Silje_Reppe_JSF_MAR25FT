import { Link, useParams } from 'react-router';

import { useProduct } from '../hooks/useProduct';

import ProductGallery from '../components/products/ProductGallery';
import ProductDetails from '../components/products/ProductDetails';
import ProductReviews from '../components/products/ProductReviews';

import styles from './ProductPage.module.css';

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { data: product, isPending, isError, refetch } = useProduct(id);

  if (isPending) {
    return (
      <p className={styles.feedback} role="status">
        Loading product...
      </p>
    );
  }

  if (isError || !product) {
    return (
      <section className={styles.feedback}>
        <h1>Unable to load product</h1>
        <p>Please try again or return to the shop.</p>

        <button
          type="button"
          className={styles.button}
          onClick={() => void refetch()}
        >
          Try again
        </button>

        <Link to="/">Continue shopping</Link>
      </section>
    );
  }

  return (
    <div className={styles.page}>
      <section className={styles.product}>
        <ProductGallery product={product} />
        <ProductDetails product={product} />
      </section>
      <ProductReviews product={product} />
    </div>
  );
}
