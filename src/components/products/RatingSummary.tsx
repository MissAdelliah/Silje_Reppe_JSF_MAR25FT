import type { Review } from '../../types/product';

import styles from './ProductReviews.module.css';

interface RatingSummaryProps {
  rating: number;
  reviews: Review[];
}

export default function RatingSummary({ rating, reviews }: RatingSummaryProps) {
  const totalReviews = reviews.length;

  return (
    <div className={styles.summary}>
      <div className={styles.average}>
        <span className={styles.score}>{rating.toFixed(1)}</span>
        <span>/ 5</span>
      </div>

      <p>
        {totalReviews} {totalReviews === 1 ? 'review' : 'reviews'}
      </p>

      <ul className={styles.distribution}>
        {[5, 4, 3, 2, 1].map((stars) => {
          const count = reviews.filter(
            (review) => review.rating === stars,
          ).length;

          const percentage =
            totalReviews > 0 ? (count / totalReviews) * 100 : 0;

          return (
            <li key={stars} className={styles.ratingRow}>
              <span>★ {stars}</span>

              <div
                className={styles.progress}
                role="meter"
                aria-label={`${stars}-star reviews`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(percentage)}
                aria-valuetext={`${count} of ${totalReviews} reviews`}
              >
                <div
                  className={styles.progressFill}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
