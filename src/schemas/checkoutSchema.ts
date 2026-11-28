import { z } from 'zod';

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(3, 'Enter your full name.'),
  email: z.string().trim().pipe(z.email('Enter a valid email address.')),
  address: z.string().trim().min(5, 'Enter a valid delivery address.'),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
