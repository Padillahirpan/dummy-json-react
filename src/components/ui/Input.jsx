import { clsx } from 'clsx';

const Input = ({
  label,
  error,
  className = '',
  id,
  required = false,
  helperText,
  ...props
}) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-grey-700"
        >
          {label}
          {required && <span className="text-red-600 ml-1">*</span>}
        </label>
      )}

      <input
        id={inputId}
        className={clsx(
          'w-full px-3 py-2',
          'font-sans text-sm',
          'bg-white border border-grey-300 rounded-md',
          'transition-colors duration-200',
          'placeholder:text-grey-400',
          'focus:outline-none focus:ring-2 focus:ring-grey-200 focus:border-grey-500',
          'disabled:bg-grey-100 disabled:cursor-not-allowed',
          error && 'border-red-500 focus:ring-red-100 focus:border-red-500',
          className
        )}
        {...props}
      />

      {helperText && !error && (
        <p className="text-xs text-grey-500">{helperText}</p>
      )}

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default Input;
