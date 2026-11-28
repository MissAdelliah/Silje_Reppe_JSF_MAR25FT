import { useEffect, useId, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { useProducts } from '../../hooks/useProducts';
import { filterProductsBySearch } from '../../utils/filtering';
import SearchResults from './SearchResults';
import styles from './SearchBar.module.css';

export default function SearchBar() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('search') ?? '');
  const [isOpen, setIsOpen] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsId = useId();

  const { data, isPending, isError, refetch } = useProducts();

  const matchingProducts = filterProductsBySearch(data ?? [], query);
  const showResults = isOpen && query.trim().length > 0;

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !formRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick);

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
    };
  }, [isOpen]);

  function handleClear() {
    setQuery('');
    inputRef.current?.focus();
    setIsOpen(false);

    if (searchParams.has('search')) {
      const params = new URLSearchParams(searchParams);

      params.delete('search');
      params.delete('page');

      setSearchParams(params);
    }
  }

  function handleSearch() {
    const searchTerm = query.trim();

    setIsOpen(false);

    if (!searchTerm) {
      navigate('/');
      return;
    }

    const params = new URLSearchParams({ search: searchTerm });

    navigate(`/?${params.toString()}`);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    handleSearch();
  }

  return (
    <form
      ref={formRef}
      role="search"
      aria-label="Search products"
      className={styles.searchBar}
      onSubmit={handleSubmit}
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          inputRef.current?.focus();
          setIsOpen(false);
        }
      }}
    >
      <div className={styles.field}>
        <span className="material-symbols-outlined" aria-hidden="true">
          search
        </span>

        <input
          ref={inputRef}
          className={styles.input}
          type="search"
          placeholder="Search"
          aria-label="Search products"
          aria-controls={showResults ? resultsId : undefined}
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
          }}
        />

        {query && (
          <button
            type="button"
            className={styles.clearButton}
            aria-label="Clear search"
            onClick={handleClear}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        )}
      </div>

      <button type="submit" className={styles.submit}>
        GO
      </button>

      {showResults && (
        <div id={resultsId} className={styles.dropdown}>
          {isPending ? (
            <p className={styles.message} role="status">
              Searching products...
            </p>
          ) : isError ? (
            <div className={styles.message}>
              <p>Unable to load products.</p>
              <button type="button" onClick={() => void refetch()}>
                Try again
              </button>
            </div>
          ) : (
            <SearchResults
              products={matchingProducts}
              onSelect={() => {
                setIsOpen(false);
                setQuery('');
              }}
              onViewAll={handleSearch}
            />
          )}
        </div>
      )}
    </form>
  );
}
