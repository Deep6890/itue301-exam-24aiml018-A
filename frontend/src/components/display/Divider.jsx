import React from 'react';

/**
 * Reusable thin horizontal or vertical divider with optional centered label.
 *
 * @param {Object} props
 * @param {'horizontal'|'vertical'} [props.orientation='horizontal']
 * @param {string} [props.label]
 * @param {string} [props.className='']
 */
export function Divider({
  orientation = 'horizontal',
  label,
  className = '',
}) {
  if (orientation === 'vertical') {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className={`ui-divider-vertical ${className}`.trim()}
      />
    );
  }

  if (label) {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        className={`flex items-center gap-3 w-full ${className}`.trim()}
      >
        <span className="ui-divider flex-1" />
        <span className="ui-caption shrink-0">{label}</span>
        <span className="ui-divider flex-1" />
      </div>
    );
  }

  return (
    <hr
      aria-orientation="horizontal"
      className={`ui-divider border-0 ${className}`.trim()}
    />
  );
}

export default Divider;
