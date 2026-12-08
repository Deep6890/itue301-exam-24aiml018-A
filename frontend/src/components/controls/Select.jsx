import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

/**
 * Controlled accessible dropdown/select supporting keyboard navigation,
 * placeholder, disabled, and error states.
 *
 * @param {Object} props
 * @param {Array<{ value: string|number, label: string, disabled?: boolean }>} [props.options=[]]
 * @param {string|number|null|undefined} props.value
 * @param {(value: string|number, option: Object) => void} props.onChange
 * @param {string} [props.placeholder='Select an option']
 * @param {string} [props.label]
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.error]
 * @param {boolean} [props.required=false]
 * @param {string} [props.id]
 * @param {string} [props.className='']
 */
export function Select({
  options = [],
  value,
  onChange,
  placeholder = 'Select an option',
  label,
  disabled = false,
  error,
  required = false,
  id,
  className = '',
}) {
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const listboxId = `${triggerId}-listbox`;
  const errorId = `${triggerId}-error`;

  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value) ?? null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleOutsideClick = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isOpen]);

  const findNextEnabledIndex = (start, step) => {
    if (options.length === 0) return -1;
    let index = start;
    for (let i = 0; i < options.length; i += 1) {
      index = (index + step + options.length) % options.length;
      if (!options[index].disabled) return index;
    }
    return -1;
  };

  const openMenu = () => {
    if (disabled) return;
    const currentIndex = options.findIndex((opt) => opt.value === value && !opt.disabled);
    const firstEnabled = currentIndex >= 0 ? currentIndex : findNextEnabledIndex(-1, 1);
    setHighlightedIndex(firstEnabled);
    setIsOpen(true);
  };

  const handleSelectOption = (option) => {
    if (disabled || option.disabled) return;
    onChange?.(option.value, option);
    setIsOpen(false);
  };

  const handleKeyDown = (event) => {
    if (disabled) return;

    switch (event.key) {
      case 'Enter':
      case ' ': {
        event.preventDefault();
        if (!isOpen) {
          openMenu();
        } else if (highlightedIndex >= 0 && options[highlightedIndex]) {
          handleSelectOption(options[highlightedIndex]);
        }
        break;
      }
      case 'ArrowDown': {
        event.preventDefault();
        if (!isOpen) {
          openMenu();
        } else {
          setHighlightedIndex((prev) => findNextEnabledIndex(prev, 1));
        }
        break;
      }
      case 'ArrowUp': {
        event.preventDefault();
        if (!isOpen) {
          openMenu();
        } else {
          setHighlightedIndex((prev) => findNextEnabledIndex(prev <= 0 ? 0 : prev, -1));
        }
        break;
      }
      case 'Home': {
        if (isOpen) {
          event.preventDefault();
          setHighlightedIndex(findNextEnabledIndex(-1, 1));
        }
        break;
      }
      case 'End': {
        if (isOpen) {
          event.preventDefault();
          setHighlightedIndex(findNextEnabledIndex(0, -1));
        }
        break;
      }
      case 'Escape': {
        if (isOpen) {
          event.preventDefault();
          setIsOpen(false);
        }
        break;
      }
      default:
        break;
    }
  };

  return (
    <div ref={containerRef} className={`ui-field relative ${className}`.trim()}>
      {label && (
        <label htmlFor={triggerId} className="ui-field-label">
          <span>{label}</span>
          {required && (
            <span className="ui-field-required" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <div className="relative">
        <button
          id={triggerId}
          type="button"
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls={listboxId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errorId : undefined}
          disabled={disabled}
          onClick={() => (isOpen ? setIsOpen(false) : openMenu())}
          onKeyDown={handleKeyDown}
          className={`ui-select-trigger ${error ? 'ui-input-error' : ''}`.trim()}
        >
          <span
            className={
              selectedOption
                ? 'truncate text-[var(--color-text-primary)]'
                : 'truncate text-[var(--color-text-secondary)]'
            }
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDown
            className={`ui-icon ui-icon-sm transition-ui ${isOpen ? 'rotate-180' : ''}`.trim()}
            aria-hidden="true"
          />
        </button>

        {isOpen && (
          <ul
            id={listboxId}
            role="listbox"
            className="ui-dropdown-menu panel-scroll anim-float-in"
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              const isHighlighted = index === highlightedIndex;
              return (
                <li key={String(option.value)} role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    disabled={Boolean(option.disabled)}
                    data-selected={isSelected ? 'true' : undefined}
                    data-highlighted={isHighlighted ? 'true' : undefined}
                    onMouseEnter={() => !option.disabled && setHighlightedIndex(index)}
                    onClick={() => handleSelectOption(option)}
                    className="ui-dropdown-option"
                  >
                    <span className="truncate">{option.label}</span>
                    {isSelected && (
                      <Check
                        className="ui-icon ui-icon-sm text-[var(--color-text-primary)]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {error && (
        <span id={errorId} role="alert" className="ui-field-error">
          {error}
        </span>
      )}
    </div>
  );
}

export default Select;
