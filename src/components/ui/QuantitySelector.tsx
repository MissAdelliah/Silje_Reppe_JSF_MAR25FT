import styles from './QuantitySelector.module.css';

interface QuantitySelectorProps {
  quantity: number;
  onChange: (quantity: number) => void;
}

export default function QuantitySelector({
  quantity,
  onChange,
}: QuantitySelectorProps) {
  return (
    <div className={styles.selector} role="group" aria-label="Quantity">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={quantity <= 1}
        onClick={() => onChange(quantity - 1)}
      >
        −
      </button>

      <span className={styles.quantity} aria-live="polite">
        {quantity}
      </span>

      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(quantity + 1)}
      >
        +
      </button>
    </div>
  );
}
