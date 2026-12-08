import React, { useId } from 'react';
import { Search, X } from 'lucide-react';
import { IconButton } from './IconButton.jsx';

/**
 * Controlled search input with optional clear callback and keyboard Escape support.
 *
 * @param {Object} props
 * @param {string} props.value
 * @param {(value: string, event?: React.ChangeEvent<HTMLInputElement>) => void} props.onChange
 * @param {() => void} [props.onClear]
 * @param {string} [props.placeholder='Search...']
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.ariaLabel]
 * @param {string} [props.clearLabel='Clear search']
 * @param {string} [props.id]
 * @param {string} [props.name]
 * @param {string} [props.className='']
 */
export function SearchInput({
  value,
  onChange,
  onClear,
  placeholder = 'Search...',
  disabled = false,
  ariaLabel,
  clearLabel = 'Clear search',
  id,
  name,
  className = '',
  ...rest
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hasValue = Boolean(value && value.length > 0);

  const triggerClear = () => {
    if (disabled) return;
    if (onClear) {
      onClear();
    } else {
      onChange?.('');
    }
  };

  const handleChange = (event) => {
    if (disabled) return;
    onChange?.(event.target.value, event);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape' && hasValue && !disabled) {
      event.preventDefault();
      triggerClear();
    }
  };

  return (
    <div className={`ui-input-wrap ${className}`.trim()}>
      <span className="ui-input-icon-left">
        <Search className="ui-icon ui-icon-sm" aria-hidden="true" />
      </span>
      <input
        id={inputId}
        name={name}
        type="search"
        value={value ?? ''}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        aria-label={ariaLabel ?? placeholder}
        className={`ui-input ui-input-has-left ${hasValue ? 'ui-input-has-right' : ''}`.trim()}
        {...rest}
      />
      {hasValue && !disabled && (
        <span className="ui-input-icon-right">
          <IconButton
            icon={X}
            size="sm"
            ariaLabel={clearLabel}
            onClick={triggerClear}
          />
        </span>
      )}
    </div>
  );
}

export default SearchInput;
