import React, { useId, useState } from 'react';

const POSITION_CLASS = {
  top: 'ui-tooltip-top',
  bottom: 'ui-tooltip-bottom',
  left: 'ui-tooltip-left',
  right: 'ui-tooltip-right',
};

/**
 * Accessible Tooltip displaying concise hint text on hover or keyboard focus.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.content
 * @param {React.ReactNode} props.children
 * @param {'top'|'bottom'|'left'|'right'} [props.position='top']
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.className='']
 */
export function Tooltip({
  content,
  children,
  position = 'top',
  disabled = false,
  className = '',
}) {
  const tooltipId = useId();
  const [visible, setVisible] = useState(false);

  if (disabled || !content) {
    return children;
  }

  const show = () => setVisible(true);
  const hide = () => setVisible(false);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      hide();
    }
  };

  return (
    <span
      className={`ui-tooltip-wrap ${className}`.trim()}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      onKeyDown={handleKeyDown}
    >
      <span aria-describedby={visible ? tooltipId : undefined} className="inline-flex">
        {children}
      </span>
      {visible && (
        <span
          id={tooltipId}
          role="tooltip"
          className={`ui-tooltip anim-fade-in ${POSITION_CLASS[position] ?? POSITION_CLASS.top}`.trim()}
        >
          {content}
        </span>
      )}
    </span>
  );
}

export default Tooltip;
