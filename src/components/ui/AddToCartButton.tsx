import toast from 'react-hot-toast';
import type { Product } from '../../types/product';
import { useCartStore } from '../../stores/cartStore';
import { formatCurrency } from '../../utils/currency';
import { getProductPrice } from '../../utils/pricing';
import styles from './AddToCartButton.module.css';

interface AddToCartButtonProps {
  product: Product;
  quantity: number;
  variant?: 'default' | 'quick';
}

export default function AddToCartButton({
  product,
  quantity,
  variant = 'default',
}: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);

  function handleAddToCart() {
    addItem(product, quantity);

    toast.success(`${product.title} added to your bag.`);
  }

  return (
    <button
      type="button"
      className={`${styles.button} ${variant === 'quick' ? styles.quick : ''}`}
      onClick={handleAddToCart}
    >
      Add to cart
      {variant === 'quick' && (
        <strong> - {formatCurrency(getProductPrice(product))}</strong>
      )}
    </button>
  );
}
