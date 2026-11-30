import type { ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface ActionButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: ButtonVariant;
  active?: boolean;
  className?: string;
}

/**
 * Reusable button component bergaya Wikipedia UI untuk berbagai aksi di aplikasi.
 */
export function ActionButton({
  children,
  onClick,
  type = 'button',
  variant = 'secondary',
  active = false,
  className = '',
}: ActionButtonProps) {
  const baseClass =
    variant === 'primary'
      ? 'btn-primary'
      : variant === 'danger'
        ? 'btn-action btn-danger'
        : 'btn-action';

  const activeClass = active ? 'active' : '';

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClass} ${activeClass} ${className}`.trim()}
    >
      {children}
    </button>
  );
}
