import { useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router';

import { useProducts } from '../hooks/useProducts';
import { useMediaQuery } from '../hooks/useMediaQuery';

import ProductGrid from '../components/products/ProductGrid';
import ProductToolbar from '../components/products/ProductToolbar';
import Pagination from '../components/ui/Pagination';

import { getCategory, filterProductsByCategory } from '../utils/categories';

import {
  getSortOption,
  filterProductsBySearch,
  sortProducts,
  type SortOption,
} from '../utils/filtering';

import { getPage, getPageCount, paginate } from '../utils/pagination';

import styles from './HomePage.module.css';

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [columns, setColumns] = useState<3 | 4>(3);

  const catalogueRef = useRef<HTMLElement>(null);

  const isMobile = useMediaQuery('(max-width: 48rem)');
  const pageSize = isMobile ? 8 : 12;

  const { data: products = [], isPending, isError, refetch } = useProducts();

  const category = getCategory(searchParams.get('category'));
  const search = searchParams.get('search') ?? '';
  const sort = getSortOption(searchParams.get('sort'));

  const categoryProducts = filterProductsByCategory(products, category);
  const matchingProducts = filterProductsBySearch(categoryProducts, search);
  const sortedProducts = sortProducts(matchingProducts, sort);

  const pageCount = getPageCount(sortedProducts.length, pageSize);

  const currentPage = Math.min(getPage(searchParams.get('page')), pageCount);

  const visibleProducts = paginate(sortedProducts, currentPage, pageSize);

  function handleSortChange(value: SortOption) {
    const params = new URLSearchParams(searchParams);

    if (value === 'default') {
      params.delete('sort');
    } else {
      params.set('sort', value);
    }

    params.delete('page');
    setSearchParams(params);
  }

  function handlePageChange(page: number) {
    const params = new URLSearchParams(searchParams);

    if (page === 1) {
      params.delete('page');
    } else {
      params.set('page', String(page));
    }

    setSearchParams(params);

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    catalogueRef.current?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }

  return (
    <section ref={catalogueRef} className={styles.catalogue}>
      <h1 className={styles.heading}>
        {search ? `Search results for "${search}"` : 'Shop products'}
      </h1>

      {isPending ? (
        <p className={styles.feedback} role="status">
          Loading products...
        </p>
      ) : isError ? (
        <div className={styles.feedback}>
          <h2>Unable to load products</h2>
          <p>Please try again.</p>

          <button
            type="button"
            className={styles.button}
            onClick={() => void refetch()}
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <ProductToolbar
            sort={sort}
            onSortChange={handleSortChange}
            columns={columns}
            onColumnsChange={setColumns}
          />

          {visibleProducts.length > 0 ? (
            <>
              <ProductGrid products={visibleProducts} columns={columns} />

              <Pagination
                currentPage={currentPage}
                pageCount={pageCount}
                onPageChange={handlePageChange}
              />
            </>
          ) : (
            <div className={styles.feedback}>
              <h2>No products found</h2>
              <p>Try another search or category.</p>

              <Link to="/" className={styles.button}>
                Explore products
              </Link>
            </div>
          )}
        </>
      )}
    </section>
  );
}
