import type { Product } from '../types/product';

type ProductPricing = Pick<Product, 'price' | 'discountedPrice'>;

export function hasDiscount(product: ProductPricing): boolean {
  return product.discountedPrice < product.price;
}

export function getProductPrice(product: ProductPricing): number {
  return hasDiscount(product) ? product.discountedPrice : product.price;
}

export function getDiscountPercentage(product: ProductPricing): number {
  if (product.price <= 0 || !hasDiscount(product)) {
    return 0;
  }

  return Math.round(
    ((product.price - product.discountedPrice) / product.price) * 100,
  );
}
