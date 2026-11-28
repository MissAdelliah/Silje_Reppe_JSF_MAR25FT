import { z } from 'zod';

export const contactSchema = z.object({
  fullName: z.string().trim().min(3, 'Enter at least 3 characters.'),
  email: z.string().trim().pipe(z.email('Enter a valid email address.')),
  subject: z.string().trim().min(3, 'Enter at least 3 characters.'),
  message: z.string().trim().min(10, 'Enter at least 10 characters.'),
});

export type ContactFormData = z.infer<typeof contactSchema>;
