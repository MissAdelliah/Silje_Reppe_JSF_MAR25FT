import type { Product } from '../types/product';
import { hasDiscount } from './pricing';

export const CATEGORIES = [
  { id: 'all', label: 'Shop All' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'beauty', label: 'Beauty' },
  { id: 'electronics', label: 'Electronics' },
  { id: 'toy', label: 'Toys' },
  { id: 'sale', label: 'Sale' },
] as const;

export type Category = (typeof CATEGORIES)[number]['id'];

type ProductCategory = Exclude<Category, 'all' | 'sale'>;

const CATEGORY_TAGS: Record<ProductCategory, string[]> = {
  fashion: [
    'fashion',
    'accessories',
    'bags',
    'glasses',
    'jewelry',
    'shoes',
    'watch',
    'watches',
  ],

  beauty: ['beauty', 'perfume', 'shampoo', 'skin care'],

  electronics: [
    'electronics',
    'audio',
    'computers',
    'gaming',
    'headphones',
    'peripherals',
    'storage',
    'wearables',
  ],

  toy: ['toy'],
};

export function getCategory(value: string | null): Category {
  return CATEGORIES.find((category) => category.id === value)?.id ?? 'all';
}

export function filterProductsByCategory(
  products: Product[],
  category: Category,
): Product[] {
  if (category === 'all') {
    return products;
  }

  if (category === 'sale') {
    return products.filter(hasDiscount);
  }

  const categoryTags = CATEGORY_TAGS[category];

  return products.filter((product) =>
    product.tags.some((tag) => categoryTags.includes(tag.trim().toLowerCase())),
  );
}
