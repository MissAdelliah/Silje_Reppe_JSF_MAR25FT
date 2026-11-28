import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  checkoutSchema,
  type CheckoutFormData,
} from '../../schemas/checkoutSchema';
import FormField from './FormField';
import Spinner from '../ui/Spinner';
import styles from './CheckoutForm.module.css';

interface CheckoutFormProps {
  onPlaceOrder: () => void;
  isProcessing: boolean;
}

export default function CheckoutForm({
  onPlaceOrder,
  isProcessing,
}: CheckoutFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: '',
      email: '',
      address: '',
    },
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit(() => onPlaceOrder())}
      noValidate
    >
      <fieldset className={styles.section} disabled={isProcessing}>
        <legend>Contact &amp; Delivery</legend>

        <FormField
          id="checkout-name"
          label="Full Name"
          placeholder="Your full name"
          autoComplete="name"
          registration={register('fullName')}
          error={errors.fullName?.message}
        />

        <FormField
          id="checkout-email"
          label="Email"
          type="email"
          placeholder="Your email address"
          autoComplete="email"
          registration={register('email')}
          error={errors.email?.message}
        />

        <FormField
          id="checkout-address"
          label="Delivery Address"
          placeholder="Street address"
          autoComplete="street-address"
          registration={register('address')}
          error={errors.address?.message}
        />
      </fieldset>

      <fieldset className={styles.section}>
        <legend>Card Details</legend>

        <p className={styles.notice}>Demo payment only.</p>

        <div className={styles.paymentField}>
          <span>Card Number</span>
          <div className={styles.demoValue}>•••• •••• •••• 4242</div>
        </div>

        <div className={styles.paymentRow}>
          <div className={styles.paymentField}>
            <span>Expiry</span>
            <div className={styles.demoValue}>12 / 30</div>
          </div>

          <div className={styles.paymentField}>
            <span>CVC</span>
            <div className={styles.demoValue}>•••</div>
          </div>
        </div>
      </fieldset>

      <button
        type="submit"
        className={styles.submit}
        disabled={isProcessing}
        aria-busy={isProcessing}
      >
        {isProcessing && <Spinner />}

        {isProcessing ? 'Completing order...' : 'Place order'}
      </button>
    </form>
  );
}
