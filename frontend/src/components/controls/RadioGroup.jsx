import React, { useId, useRef } from 'react';

/**
 * Controlled RadioGroup supporting keyboard arrow navigation and optional descriptions.
 *
 * @param {Object} props
 * @param {Array<{ value: string|number, label: string, description?: string, disabled?: boolean }>} [props.options=[]]
 * @param {string|number|null|undefined} props.value
 * @param {(value: string|number, option: Object) => void} props.onChange
 * @param {string} [props.name]
 * @param {string} [props.label]
 * @param {'vertical'|'horizontal'} [props.orientation='vertical']
 * @param {boolean} [props.disabled=false]
 * @param {boolean} [props.required=false]
 * @param {string} [props.error]
 * @param {string} [props.className='']
 */
export function RadioGroup({
  options = [],
  value,
  onChange,
  name,
  label,
  orientation = 'vertical',
  disabled = false,
  required = false,
  error,
  className = '',
}) {
  const generatedId = useId();
  const groupName = name ?? generatedId;
  const labelId = `${generatedId}-label`;
  const errorId = `${generatedId}-error`;
  const itemRefs = useRef([]);

  const enabledOptions = options.filter((opt) => !disabled && !opt.disabled);

  const handleSelect = (option) => {
    if (disabled || option.disabled) return;
    onChange?.(option.value, option);
  };

  const handleKeyDown = (event, currentOption) => {
    if (disabled || enabledOptions.length === 0) return;

    const currentEnabledIndex = enabledOptions.findIndex(
      (opt) => opt.value === currentOption.value
    );
    if (currentEnabledIndex < 0) return;

    let nextIndex = -1;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (currentEnabledIndex + 1) % enabledOptions.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (currentEnabledIndex - 1 + enabledOptions.length) % enabledOptions.length;
    }

    if (nextIndex >= 0) {
      event.preventDefault();
      const nextOption = enabledOptions[nextIndex];
      onChange?.(nextOption.value, nextOption);
      const optionIdx = options.findIndex((opt) => opt.value === nextOption.value);
      itemRefs.current[optionIdx]?.focus();
    }
  };

  return (
    <div className={`ui-field ${className}`.trim()}>
      {label && (
        <span id={labelId} className="ui-field-label">
          <span>{label}</span>
          {required && (
            <span className="ui-field-required" aria-hidden="true">
              *
            </span>
          )}
        </span>
      )}
      <div
        role="radiogroup"
        aria-labelledby={label ? labelId : undefined}
        aria-required={required || undefined}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errorId : undefined}
        data-orientation={orientation}
        className="ui-radio-group"
      >
        {options.map((option, index) => {
          const isSelected = option.value === value;
          const isItemDisabled = disabled || Boolean(option.disabled);
          const isFocusable =
            isSelected ||
            (value === undefined || value === null
              ? index === 0 && !isItemDisabled
              : false);

          return (
            <button
              key={String(option.value)}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              type="button"
              role="radio"
              name={groupName}
              aria-checked={isSelected}
              disabled={isItemDisabled}
              tabIndex={isFocusable ? 0 : -1}
              data-selected={isSelected ? 'true' : undefined}
              onClick={() => handleSelect(option)}
              onKeyDown={(e) => handleKeyDown(e, option)}
              className="ui-radio-item"
            >
              <span aria-hidden="true" className="ui-radio-circle">
                <span className="ui-radio-dot" />
              </span>
              <span className="flex flex-col">
                <span className="ui-label">{option.label}</span>
                {option.description && (
                  <span className="ui-caption">{option.description}</span>
                )}
              </span>
            </button>
          );
        })}
      </div>
      {error && (
        <span id={errorId} role="alert" className="ui-field-error">
          {error}
        </span>
      )}
    </div>
  );
}

export default RadioGroup;
