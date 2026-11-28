import type { Product } from '../types/product';
import { getProductPrice } from './pricing';

export const SORT_OPTIONS = [
  { value: 'default', label: 'Sort' },
  { value: 'price-asc', label: 'Price: Low to high' },
  { value: 'price-desc', label: 'Price: High to low' },
  { value: 'rating', label: 'Highest rated' },
  { value: 'name-asc', label: 'Name: A–Z' },
  { value: 'name-desc', label: 'Name: Z–A' },
] as const;

export type SortOption = (typeof SORT_OPTIONS)[number]['value'];

export function getSortOption(value: string | null): SortOption {
  return (
    SORT_OPTIONS.find((option) => option.value === value)?.value ?? 'default'
  );
}

export function filterProductsBySearch(
  products: Product[],
  query: string,
): Product[] {
  const searchTerm = query.trim().toLowerCase();

  if (!searchTerm) {
    return products;
  }

  return products.filter((product) =>
    [product.title, ...product.tags]
      .join(' ')
      .toLowerCase()
      .includes(searchTerm),
  );
}

export function sortProducts(products: Product[], sort: SortOption): Product[] {
  const sortedProducts = [...products];

  switch (sort) {
    case 'price-asc':
      return sortedProducts.sort(
        (a, b) => getProductPrice(a) - getProductPrice(b),
      );

    case 'price-desc':
      return sortedProducts.sort(
        (a, b) => getProductPrice(b) - getProductPrice(a),
      );

    case 'rating':
      return sortedProducts.sort((a, b) => b.rating - a.rating);

    case 'name-asc':
      return sortedProducts.sort((a, b) => a.title.localeCompare(b.title));

    case 'name-desc':
      return sortedProducts.sort((a, b) => b.title.localeCompare(a.title));

    default:
      return sortedProducts;
  }
}
