import { Link, useLocation, useSearchParams } from 'react-router';

import { CATEGORIES, getCategory } from '../../utils/categories';

import styles from './CategoryNav.module.css';

export default function CategoryNav() {
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const activeCategory = getCategory(searchParams.get('category'));

  return (
    <nav className={styles.navigation} aria-label="Product categories">
      <ul className={styles.list}>
        {CATEGORIES.map((category) => {
          const isActive =
            location.pathname === '/' && activeCategory === category.id;

          return (
            <li
              key={category.id}
              className={category.id === 'all' ? styles.shopAll : undefined}
            >
              <Link
                to={category.id === 'all' ? '/' : `/?category=${category.id}`}
                className={`${styles.link} ${isActive ? styles.active : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {category.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
