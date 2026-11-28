import type { Review } from '../../types/product';
import RatingStars from '../ui/RatingStars';
import styles from './ProductReviews.module.css';

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className={styles.review}>
      <div className={styles.reviewHeader}>
        <h3 className={styles.username}>{review.username}</h3>
        <RatingStars rating={review.rating} />
      </div>

      <p className={styles.reviewText}>{review.description}</p>
    </article>
  );
}
