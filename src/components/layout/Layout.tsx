import { Outlet } from 'react-router';
import Footer from './Footer';
import styles from './Layout.module.css';

export default function Layout() {
  return (
    <>
      <main id="main-content" className={styles.main}>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
