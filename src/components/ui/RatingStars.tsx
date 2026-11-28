import styles from './RatingStars.module.css';

interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
}

export default function RatingStars({ rating, reviewCount }: RatingStarsProps) {
  const filledStars = Math.min(5, Math.max(0, Math.round(rating)));

  const accessibleLabel =
    `Rating: ${rating} out of 5 stars` +
    (reviewCount !== undefined ? `, ${reviewCount} reviews` : '');

  return (
    <span className={styles.rating} role="img" aria-label={accessibleLabel}>
      <span className={styles.stars} aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <span key={index}>{index < filledStars ? '★' : '☆'}</span>
        ))}
      </span>

      {reviewCount !== undefined && (
        <span className={styles.count} aria-hidden="true">
          ({reviewCount})
        </span>
      )}
    </span>
  );
}
