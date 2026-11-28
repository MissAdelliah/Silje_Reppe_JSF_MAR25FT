import type { UseFormRegisterReturn } from 'react-hook-form';
import styles from './FormField.module.css';

interface FormFieldProps {
  id: string;
  label: string;
  registration: UseFormRegisterReturn;
  type?: 'text' | 'email';
  placeholder?: string;
  autoComplete?: string;
  error?: string;
  multiline?: boolean;
}

export default function FormField({
  id,
  label,
  registration,
  type = 'text',
  placeholder,
  autoComplete,
  error,
  multiline = false,
}: FormFieldProps) {
  const fieldClassName = `${styles.input} ${error ? styles.invalid : ''}`;

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
        <span className={styles.required} aria-hidden="true">
          *
        </span>
      </label>

      {multiline ? (
        <textarea
          id={id}
          className={fieldClassName}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          rows={5}
          required
          {...registration}
        />
      ) : (
        <input
          id={id}
          type={type}
          className={fieldClassName}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          required
          {...registration}
        />
      )}

      {error && (
        <p id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
