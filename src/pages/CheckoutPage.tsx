import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { useCartStore } from '../stores/cartStore';
import { getCartTotals } from '../utils/cartTotals';
import type { CompletedOrder } from '../types/order';
import CheckoutForm from '../components/forms/CheckoutForm';
import OrderSummary from '../components/cart/OrderSummary';
import styles from './CheckoutPage.module.css';

export default function CheckoutPage() {
  const navigate = useNavigate();

  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(
    null,
  );

  useEffect(() => {
    if (!completedOrder) return;

    clearCart();

    navigate('/checkout/success', {
      state: { order: completedOrder },
      replace: true,
    });
  }, [completedOrder, clearCart, navigate]);

  function handlePlaceOrder() {
    setCompletedOrder({
      items: items.map((item) => ({ ...item })),
      total: getCartTotals(items).subtotal,
    });
  }

  if (completedOrder) {
    return <p role="status">Completing your order...</p>;
  }

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        <section>
          <h1 className={styles.heading}>Payment Details</h1>

          <CheckoutForm onPlaceOrder={handlePlaceOrder} />
        </section>

        <OrderSummary items={items} />
      </div>
    </div>
  );
}
