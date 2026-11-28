import {
  SORT_OPTIONS,
  getSortOption,
  type SortOption,
} from '../../utils/filtering';

import styles from './ProductToolbar.module.css';

interface ProductToolbarProps {
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  columns: 3 | 4;
  onColumnsChange: (columns: 3 | 4) => void;
}

export default function ProductToolbar({
  sort,
  onSortChange,
  columns,
  onColumnsChange,
}: ProductToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.sort}>
        <select
          className={styles.select}
          aria-label="Sort products"
          value={sort}
          onChange={(event) => onSortChange(getSortOption(event.target.value))}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <span
          className={`material-symbols-outlined ${styles.arrow}`}
          aria-hidden="true"
        >
          expand_more
        </span>
      </div>

      <button
        type="button"
        className={styles.layoutButton}
        aria-label="Four-column grid layout"
        aria-pressed={columns === 4}
        title={`Switch to ${columns === 3 ? 4 : 3} columns`}
        onClick={() => onColumnsChange(columns === 3 ? 4 : 3)}
      >
        <span
          className={`${styles.gridIcon} ${
            columns === 4 ? styles.fourColumns : ''
          }`}
          aria-hidden="true"
        >
          {Array.from({ length: columns * 3 }, (_, index) => (
            <span key={index} />
          ))}
        </span>
      </button>
    </div>
  );
}
