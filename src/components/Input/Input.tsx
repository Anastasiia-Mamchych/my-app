// Input.tsx
import React, { useState, forwardRef } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import styles from './Input.module.css';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  clearable?: boolean;
  onClear?: () => void; // для очищення з батьківського компонента
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { type = 'text', clearable = false, className = '', onClear, ...rest },
  ref
) {
  const [visible, setVisible] = useState(type !== 'password');

  const toggle = () => setVisible(v => !v);

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClear?.(); // чистимо стейт у батька
  };

  return (
    <div className={`${styles.wrapper} ${className}`}>
      <input
        ref={ref}
        className={styles.input}
        type={visible ? (type === 'number' ? 'number' : 'text') : 'password'}
        {...rest}
      />

      {type === 'password' && (
        <button
          aria-label={visible ? 'Hide password' : 'Show password'}
          onClick={toggle}
          className={styles.iconBtn}
          type="button"
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      )}

      {clearable && (
        <button
          aria-label="Clear"
          onClick={handleClear}
          className={styles.clearBtn}
          type="button"
        >
          ×
        </button>
      )}
    </div>
  );
});

export default Input;
