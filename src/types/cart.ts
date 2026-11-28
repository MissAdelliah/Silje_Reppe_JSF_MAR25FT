import type { Product } from './product';

export type CartProduct = Pick<
  Product,
  'id' | 'title' | 'image' | 'price' | 'discountedPrice'
>;

export interface CartItem extends CartProduct {
  quantity: number;
}
