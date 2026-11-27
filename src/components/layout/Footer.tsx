import { Link } from 'react-router';
import logo from '../../assets/logo.svg';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Link to="/" aria-label="ShopIT homepage">
        <img src={logo} alt="ShopIT" className={styles.logo} />
      </Link>

      <nav className={styles.navigation} aria-label="Footer navigation">
        <Link to="/return-policy">Return Policy</Link>
        <Link to="/terms">Terms &amp; Conditions</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <p className={styles.copyright}>&copy; ShopIT. All rights reserved.</p>
    </footer>
  );
}
