import React from 'react';
import { BaseProps } from '../../types';

export interface ButtonProps extends BaseProps {
  children: React.ReactNode;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  disabled = false,
  variant = 'primary',
  size = 'md',
  className = '',
  style,
}) => {
  const baseStyles: React.CSSProperties = {
    padding: size === 'sm' ? '4px 8px' : size === 'md' ? '8px 16px' : '12px 24px',
    fontSize: size === 'sm' ? '12px' : size === 'md' ? '14px' : '16px',
    border: variant === 'outline' ? '1px solid #ccc' : 'none',
    backgroundColor:
      variant === 'primary'
        ? '#007bff'
        : variant === 'secondary'
        ? '#6c757d'
        : 'transparent',
    color: variant === 'outline' ? '#333' : '#fff',
    borderRadius: '4px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
    ...style,
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={baseStyles}
    >
      {children}
    </button>
  );
};
