import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { clsx } from 'clsx';

const SearchInput = ({
  value = '',
  onChange,
  placeholder = 'Search...',
  debounceMs = 300,
  className = '',
  ...props
}) => {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localValue !== value) {
        onChange(localValue);
      }
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [localValue, debounceMs, onChange, value]);

  const handleClear = () => {
    setLocalValue('');
    onChange('');
  };

  return (
    <div className={clsx('relative', className)} {...props}>
      <div className="relative flex items-center">
        <Search className="absolute left-3 w-4 h-4 text-grey-400" strokeWidth={2} />
        <input
          type="text"
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-grey-300 rounded-md focus:outline-none focus:ring-2 focus:ring-grey-200 focus:border-grey-500 placeholder:text-grey-400"
        />
        {localValue && (
          <button
            onClick={handleClear}
            className="absolute right-2 p-1 text-grey-400 hover:text-grey-600 hover:bg-grey-100 rounded transition-colors"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchInput;
