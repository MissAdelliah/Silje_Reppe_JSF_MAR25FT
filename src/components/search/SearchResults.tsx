import { Link } from 'react-router';

import type { Product } from '../../types/product';
import { formatCurrency } from '../../utils/currency';
import { getProductPrice, hasDiscount } from '../../utils/pricing';

import styles from './SearchResults.module.css';

interface SearchResultsProps {
  products: Product[];
  onSelect: () => void;
  onViewAll: () => void;
}

export default function SearchResults({
  products,
  onSelect,
  onViewAll,
}: SearchResultsProps) {
  if (products.length === 0) {
    return (
      <p className={styles.empty} role="status">
        No products found.
      </p>
    );
  }

  return (
    <>
      <ul className={styles.results} aria-label="Matching products">
        {products.slice(0, 5).map((product) => (
          <li key={product.id}>
            <Link
              to={`/products/${product.id}`}
              className={styles.result}
              onClick={onSelect}
            >
              <img
                src={product.image.url}
                alt={product.image.alt}
                className={styles.image}
              />

              <div className={styles.details}>
                <span className={styles.title}>{product.title}</span>

                <div className={styles.prices}>
                  <span>{formatCurrency(getProductPrice(product))}</span>

                  {hasDiscount(product) && (
                    <s>{formatCurrency(product.price)}</s>
                  )}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {products.length > 5 && (
        <button type="button" className={styles.viewAll} onClick={onViewAll}>
          View all {products.length} results
        </button>
      )}
    </>
  );
}
