import type { Product } from '../../types/product';

import ProductCard from './ProductCard';
import styles from './ProductGrid.module.css';

interface ProductGridProps {
  products: Product[];
  columns: 3 | 4;
}

export default function ProductGrid({ products, columns }: ProductGridProps) {
  return (
    <div
      className={`${styles.grid} ${columns === 4 ? styles.fourColumns : ''}`}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
