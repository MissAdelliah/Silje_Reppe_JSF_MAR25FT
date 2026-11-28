import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import logo from '../../assets/logo.svg';
import { useCartStore } from '../../stores/cartStore';
import SearchBar from '../search/SearchBar';
import CategoryNav from './CategoryNav';
import MobileMenu from './MobileMenu';
import PromotionBanner from './PromotionBanner';
import styles from './Header.module.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const itemCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0),
  );

  const hasItems = itemCount > 0;

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <button
          type="button"
          className={`${styles.menuToggle} ${
            isMenuOpen ? styles.menuOpen : ''
          }`}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((previous) => !previous)}
        >
          <span
            className={`material-symbols-outlined ${styles.menuIcon}`}
            aria-hidden="true"
          >
            menu
          </span>

          <span
            className={`material-symbols-outlined ${styles.closeIcon}`}
            aria-hidden="true"
          >
            close
          </span>
        </button>

        <Link to="/" className={styles.logoLink} onClick={closeMenu}>
          <img src={logo} alt="ShopIT" className={styles.logo} />
        </Link>

        <Link to="/" className={styles.shopLink}>
          Shop All
        </Link>

        <MobileMenu isOpen={isMenuOpen} onNavigate={closeMenu} />

        <div className={styles.search}>
          <SearchBar />
        </div>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `${styles.contactLink} ${isActive ? styles.active : ''}`
          }
        >
          Contact
        </NavLink>

        <NavLink
          to="/cart"
          aria-label={`Shopping cart, ${itemCount} ${
            itemCount === 1 ? 'item' : 'items'
          }`}
          onClick={closeMenu}
          className={({ isActive }) =>
            `${styles.cartLink} ${isActive ? styles.active : ''} ${
              hasItems ? styles.hasItems : ''
            }`
          }
        >
          <span className={styles.cartLabel}>Cart</span>

          <span
            className={`material-symbols-outlined ${styles.bagIcon} ${
              hasItems ? styles.swinging : ''
            }`}
            aria-hidden="true"
          >
            shopping_bag
          </span>

          {hasItems && (
            <span className={styles.cartCount} aria-hidden="true">
              {itemCount}
            </span>
          )}
        </NavLink>
      </div>

      <CategoryNav />
      <PromotionBanner />
    </header>
  );
}
