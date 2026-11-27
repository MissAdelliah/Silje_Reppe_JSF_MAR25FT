import { Outlet } from 'react-router';
import Header from './Header';
import Footer from './Footer';
import styles from './Layout.module.css';

export default function Layout() {
  return (
    <>
      <Header />

      <main id="main-content" className={styles.main}>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
