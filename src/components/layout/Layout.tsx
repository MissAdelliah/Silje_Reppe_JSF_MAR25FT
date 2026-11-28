import { Outlet } from 'react-router';
import { Toaster } from 'react-hot-toast';

import { useMediaQuery } from '../../hooks/useMediaQuery';

import Header from './Header';
import Footer from './Footer';
import Snowfall from '../effects/Snowfall';

import styles from './Layout.module.css';

export default function Layout() {
  const isMobile = useMediaQuery('(max-width: 48rem)');

  return (
    <>
      <Header />

      <main id="main-content" className={styles.main}>
        <Outlet />
      </main>

      <Footer />

      <Snowfall />

      <Toaster
        position={isMobile ? 'bottom-center' : 'top-right'}
        containerStyle={
          isMobile
            ? {
                bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))',
              }
            : undefined
        }
        toastOptions={{
          duration: 4000,
          style: {
            background: 'var(--color-surface)',
            color: 'var(--color-heading)',
            fontFamily: 'var(--font-family)',
          },
          success: {
            iconTheme: {
              primary: 'var(--color-success)',
              secondary: 'var(--color-background)',
            },
          },
          error: {
            iconTheme: {
              primary: 'var(--color-error)',
              secondary: 'var(--color-background)',
            },
          },
        }}
      />
    </>
  );
}
