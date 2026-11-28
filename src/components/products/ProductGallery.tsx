import type { Product } from '../../types/product';
import DiscountBadge from '../ui/DiscountBadge';

import styles from './ProductGallery.module.css';

interface ProductGalleryProps {
  product: Product;
}

export default function ProductGallery({ product }: ProductGalleryProps) {
  return (
    <div className={styles.gallery}>
      <img
        src={product.image.url}
        alt={product.image.alt}
        className={styles.image}
      />

      <div className={styles.discount}>
        <DiscountBadge product={product} />
      </div>
    </div>
  );
}
