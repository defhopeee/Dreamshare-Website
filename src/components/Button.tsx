import { ButtonProps } from '@/types';

/**
 * Reusable button component following Dreamshare design system
 */
export default function Button({ 
  children, 
  variant = 'primary', 
  onClick, 
  type = 'button',
  className = ''
}: ButtonProps) {
  const baseClass = 'btn';
  const variantClass = variant === 'primary' ? 'btn-primary' : 'btn-outline';
  
  return (
    <button 
      type={type}
      className={`${baseClass} ${variantClass} ${className}`}
      onClick={onClick}
      aria-label={typeof children === 'string' ? children : undefined}
    >
      {children}
    </button>
  );
}
