import toast from 'react-hot-toast';
import type { Product } from '../../types/product';
import { useCartStore } from '../../stores/cartStore';
import styles from './AddToCartButton.module.css';

interface AddToCartButtonProps {
  product: Product;
  quantity: number;
}

export default function AddToCartButton({
  product,
  quantity,
}: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);

  function handleAddToCart() {
    addItem(product, quantity);

    toast.success(`${product.title} added to your bag.`);
  }

  return (
    <button type="button" className={styles.button} onClick={handleAddToCart}>
      Add to cart
    </button>
  );
}
