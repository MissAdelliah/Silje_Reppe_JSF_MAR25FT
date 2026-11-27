import type { Product } from '../types/product';

export function filterProductsBySearch(
  products: Product[],
  query: string,
): Product[] {
  const searchTerm = query.trim().toLowerCase();

  if (!searchTerm) {
    return products;
  }

  return products.filter((product) => {
    const searchableContent = [product.title, ...product.tags]
      .join(' ')
      .toLowerCase();

    return searchableContent.includes(searchTerm);
  });
}
