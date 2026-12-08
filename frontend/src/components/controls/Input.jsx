import React, { useId, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { IconButton } from './IconButton.jsx';

function renderAdornment(icon) {
  if (!icon) return null;
  if (React.isValidElement(icon)) return icon;
  const IconComponent = icon;
  return <IconComponent className="ui-icon ui-icon-sm" aria-hidden="true" />;
}

/**
 * Controlled text input with label, validation error, required, and disabled states.
 *
 * @param {Object} props
 * @param {string} [props.label]
 * @param {string} props.value
 * @param {(value: string, event: React.ChangeEvent<HTMLInputElement>) => void} props.onChange
 * @param {string} [props.placeholder='']
 * @param {string} [props.error]
 * @param {string} [props.helperText]
 * @param {boolean} [props.required=false]
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.type='text']
 * @param {string} [props.id]
 * @param {string} [props.name]
 * @param {string} [props.autoComplete]
 * @param {React.ReactNode|React.ComponentType} [props.leadingIcon]
 * @param {React.ReactNode|React.ComponentType} [props.trailingIcon]
 * @param {string} [props.className='']
 */
export function Input({
  label,
  value,
  onChange,
  placeholder = '',
  error,
  helperText,
  required = false,
  disabled = false,
  type = 'text',
  id,
  name,
  autoComplete,
  leadingIcon,
  trailingIcon,
  showPasswordToggle = true,
  className = '',
  ...rest
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;
  const [passwordVisible, setPasswordVisible] = useState(false);

  const isPasswordType = type === 'password' && showPasswordToggle;
  const effectiveType = isPasswordType && passwordVisible ? 'text' : type;
  const hasTrailing = Boolean(trailingIcon) || isPasswordType;

  const describedBy = error ? errorId : helperText ? helperId : undefined;

  const handleChange = (event) => {
    if (disabled) return;
    onChange?.(event.target.value, event);
  };

  return (
    <div className={`ui-field ${className}`.trim()}>
      {label && (
        <label htmlFor={inputId} className="ui-field-label">
          <span>{label}</span>
          {required && (
            <span className="ui-field-required" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <div className="ui-input-wrap">
        {leadingIcon && (
          <span className="ui-input-icon-left">{renderAdornment(leadingIcon)}</span>
        )}
        <input
          id={inputId}
          name={name}
          type={effectiveType}
          value={value ?? ''}
          onChange={handleChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={[
            'ui-input',
            leadingIcon ? 'ui-input-has-left' : '',
            hasTrailing ? 'ui-input-has-right' : '',
            error ? 'ui-input-error' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          {...rest}
        />
        {isPasswordType ? (
          <span className="ui-input-icon-right">
            <IconButton
              icon={passwordVisible ? EyeOff : Eye}
              size="sm"
              disabled={disabled}
              ariaLabel={passwordVisible ? 'Hide password' : 'Show password'}
              onClick={() => setPasswordVisible((prev) => !prev)}
            />
          </span>
        ) : trailingIcon ? (
          <span className="ui-input-icon-right">{renderAdornment(trailingIcon)}</span>
        ) : null}
      </div>
      {error ? (
        <span id={errorId} role="alert" className="ui-field-error">
          {error}
        </span>
      ) : helperText ? (
        <span id={helperId} className="ui-field-helper">
          {helperText}
        </span>
      ) : null}
    </div>
  );
}

export default Input;
