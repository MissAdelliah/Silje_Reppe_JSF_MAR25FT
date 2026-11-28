import type { Product } from '../../types/product';
import RatingSummary from './RatingSummary';
import ReviewCard from './ReviewCard';
import styles from './ProductReviews.module.css';

interface ProductReviewsProps {
  product: Product;
}

export default function ProductReviews({ product }: ProductReviewsProps) {
  return (
    <section className={styles.reviews} aria-labelledby="reviews-heading">
      <h2 id="reviews-heading" className={styles.heading}>
        Rating &amp; Reviews
      </h2>

      <RatingSummary rating={product.rating} reviews={product.reviews} />

      <div className={styles.reviewList}>
        {product.reviews.length > 0 ? (
          product.reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))
        ) : (
          <p className={styles.empty}>No customer reviews yet.</p>
        )}
      </div>
    </section>
  );
}
