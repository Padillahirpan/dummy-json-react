import { clsx } from 'clsx';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  icon: Icon,
  ...props
}) => {
  const baseStyles = `
    inline-flex items-center justify-center gap-2
    font-sans font-medium
    rounded-md
    transition-all duration-200 ease-default
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const variants = {
    primary: `
      bg-grey-900 text-white
      hover:bg-grey-800
      focus:ring-grey-400
    `,
    secondary: `
      bg-white text-grey-700 border border-grey-300
      hover:bg-grey-50
      focus:ring-grey-400
    `,
    danger: `
      bg-white text-red-600 border border-grey-300
      hover:bg-red-50 hover:border-red-200
      focus:ring-red-400
    `,
    ghost: `
      bg-transparent text-grey-700
      hover:bg-grey-100
      focus:ring-grey-400
    `,
    outline: `
      bg-transparent text-grey-900 border border-grey-300
      hover:bg-grey-50
      focus:ring-grey-400
    `,
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={clsx(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {Icon && <Icon className="w-4 h-4" strokeWidth={2} />}
      {children}
    </button>
  );
};

export default Button;
