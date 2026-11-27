import { NavLink } from 'react-router';
import styles from './MobileMenu.module.css';

interface MobileMenuProps {
  isOpen: boolean;
  onNavigate: () => void;
}

export default function MobileMenu({ isOpen, onNavigate }: MobileMenuProps) {
  return (
    <nav
      id="mobile-navigation"
      aria-label="Mobile navigation"
      className={`${styles.menu} ${isOpen ? styles.open : ''}`}
      inert={!isOpen}
    >
      <div className={styles.content}>
        <NavLink to="/" end onClick={onNavigate}>
          Shop All
        </NavLink>

        <NavLink to="/contact" onClick={onNavigate}>
          Contact
        </NavLink>
      </div>
    </nav>
  );
}
