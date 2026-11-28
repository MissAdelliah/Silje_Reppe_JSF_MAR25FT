import { Link } from 'react-router';

import { useProducts } from '../../hooks/useProducts';
import { getDiscountPercentage } from '../../utils/pricing';

import styles from './PromotionBanner.module.css';

export default function PromotionBanner() {
  const { data: products = [] } = useProducts();

  const highestDiscount = Math.max(0, ...products.map(getDiscountPercentage));

  const title = highestDiscount > 0 ? 'BLACK WEEK SALE' : 'SHOPIT';

  const message =
    highestDiscount > 0
      ? `UP TO ${highestDiscount}% OFF`
      : 'DISCOVER OUR LATEST PRODUCTS';

  return (
    <aside className={styles.banner} aria-label="Shop promotion">
      <Link
        to={highestDiscount > 0 ? '/?category=sale' : '/'}
        className={styles.viewport}
        aria-label={`${title} ${message}`}
      >
        <div className={styles.track} aria-hidden="true">
          {[0, 1].map((group) => (
            <div key={group} className={styles.group}>
              {Array.from({ length: 3 }, (_, index) => (
                <span key={index} className={styles.message}>
                  <strong>{title}</strong> {message}
                </span>
              ))}
            </div>
          ))}
        </div>
      </Link>
    </aside>
  );
}
