import React, { useId } from 'react';
import { Check, Minus } from 'lucide-react';

/**
 * Controlled Checkbox component with accessible native input and custom neutral styling.
 *
 * @param {Object} props
 * @param {boolean} props.checked
 * @param {(checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void} props.onChange
 * @param {string} [props.label]
 * @param {string} [props.description]
 * @param {boolean} [props.disabled=false]
 * @param {boolean} [props.indeterminate=false]
 * @param {string} [props.error]
 * @param {string} [props.id]
 * @param {string} [props.name]
 * @param {string} [props.className='']
 */
export function Checkbox({
  checked = false,
  onChange,
  label,
  description,
  disabled = false,
  indeterminate = false,
  error,
  id,
  name,
  className = '',
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  const handleChange = (event) => {
    if (disabled) return;
    onChange?.(event.target.checked, event);
  };

  const isActive = checked || indeterminate;

  return (
    <div className={`ui-field ${className}`.trim()}>
      <label
        htmlFor={inputId}
        data-disabled={disabled ? 'true' : undefined}
        className="ui-check-row"
      >
        <span className="relative inline-flex">
          <input
            id={inputId}
            name={name}
            type="checkbox"
            checked={checked}
            disabled={disabled}
            aria-checked={indeterminate ? 'mixed' : checked}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={error ? errorId : undefined}
            onChange={handleChange}
            className="sr-only"
          />
          <span
            aria-hidden="true"
            data-checked={isActive ? 'true' : undefined}
            className="ui-checkbox-box"
          >
            {indeterminate ? (
              <Minus className="w-3 h-3" strokeWidth={2.2} />
            ) : checked ? (
              <Check className="w-3 h-3" strokeWidth={2.2} />
            ) : null}
          </span>
        </span>
        {(label || description) && (
          <span className="flex flex-col">
            {label && <span className="ui-label">{label}</span>}
            {description && <span className="ui-caption">{description}</span>}
          </span>
        )}
      </label>
      {error && (
        <span id={errorId} role="alert" className="ui-field-error">
          {error}
        </span>
      )}
    </div>
  );
}

export default Checkbox;
