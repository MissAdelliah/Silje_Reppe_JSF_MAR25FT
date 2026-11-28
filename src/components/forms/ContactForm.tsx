import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';

import {
  contactSchema,
  type ContactFormData,
} from '../../schemas/contactSchema';

import FormField from './FormField';
import styles from './ContactForm.module.css';

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      email: '',
      subject: '',
      message: '',
    },
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  function onSubmit() {
    toast.success('Thank you! Your demo message has been submitted.');
    reset();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <fieldset className={styles.section}>
        <legend>Your Details</legend>

        <FormField
          id="contact-name"
          label="Full Name"
          placeholder="Your full name"
          autoComplete="name"
          registration={register('fullName')}
          error={errors.fullName?.message}
        />

        <FormField
          id="contact-email"
          label="Email"
          type="email"
          placeholder="Your email address"
          autoComplete="email"
          registration={register('email')}
          error={errors.email?.message}
        />
      </fieldset>

      <fieldset className={styles.section}>
        <legend>Message to us</legend>

        <FormField
          id="contact-subject"
          label="Subject"
          placeholder="What is it about?"
          registration={register('subject')}
          error={errors.subject?.message}
        />

        <FormField
          id="contact-message"
          label="Message"
          placeholder="Your message to us."
          registration={register('message')}
          error={errors.message?.message}
          multiline
        />
      </fieldset>

      <button type="submit" className={styles.submit}>
        Submit
      </button>

      <p className={styles.notice}>
        This is a demonstration form. No email will be sent.
      </p>
    </form>
  );
}
