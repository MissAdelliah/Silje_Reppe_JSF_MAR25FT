import { useState } from 'react';
import type { Product } from '../../types/product';
import ProductPrice from '../ui/ProductPrice';
import RatingStars from '../ui/RatingStars';
import QuantitySelector from '../ui/QuantitySelector';
import AddToCartButton from '../ui/AddToCartButton';
import styles from './ProductDetails.module.css';

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className={styles.details}>
      {product.tags.length > 0 && (
        <p className={styles.tags}>{product.tags.join(' · ')}</p>
      )}

      <h1 className={styles.title}>{product.title}</h1>

      <div className={styles.rating}>
        <RatingStars
          rating={product.rating}
          reviewCount={product.reviews.length}
        />
      </div>

      <div className={styles.price}>
        <ProductPrice product={product} />
      </div>

      <details className={styles.description} open>
        <summary>Description</summary>
        <p>{product.description}</p>
      </details>

      <div className={styles.purchase}>
        <QuantitySelector quantity={quantity} onChange={setQuantity} />

        <AddToCartButton product={product} quantity={quantity} />
      </div>
    </div>
  );
}
