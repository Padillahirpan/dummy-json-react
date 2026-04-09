import { clsx } from 'clsx';
import { forwardRef } from 'react';

const Card = forwardRef(({
  children,
  className = '',
  padding = 'md',
  variant = 'default',
  ...props
}, ref) => {
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  };

  const variants = {
    default: 'bg-white border border-grey-200',
    elevated: 'bg-white border border-grey-200 shadow-md',
    outlined: 'bg-white border-2 border-grey-300',
    flat: 'bg-grey-50 border-0',
  };

  return (
    <div
      ref={ref}
      className={clsx(
        'rounded-lg transition-all duration-200',
        variants[variant],
        paddings[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';

export default Card;
