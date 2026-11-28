import { Link } from 'react-router';
import type { Product } from '../../types/product';
import DiscountBadge from '../ui/DiscountBadge';
import ProductPrice from '../ui/ProductPrice';
import RatingStars from '../ui/RatingStars';
import AddToCartButton from '../ui/AddToCartButton';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <img
          src={product.image.url}
          alt={product.image.alt}
          className={styles.image}
          loading="lazy"
          decoding="async"
        />

        <div className={styles.discount}>
          <DiscountBadge product={product} />
        </div>

        <div className={styles.quickAdd}>
          <AddToCartButton product={product} quantity={1} variant="quick" />
        </div>
      </div>

      <div className={styles.details}>
        <h2 className={styles.title}>
          <Link to={`/products/${product.id}`} className={styles.link}>
            {product.title}
          </Link>
        </h2>

        <ProductPrice product={product} />

        <div className={styles.rating}>
          <span>rating:</span>

          <RatingStars
            rating={product.rating}
            reviewCount={product.reviews.length}
          />
        </div>
      </div>
    </article>
  );
}
