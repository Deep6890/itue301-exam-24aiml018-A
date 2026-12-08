import React from 'react';
import { Card } from './Card.jsx';
import { Badge } from './Badge.jsx';

/**
 * Presentation-only KPI Card displaying label, value, and optional supporting metadata.
 *
 * @param {Object} props
 * @param {string} props.label
 * @param {string|number} props.value
 * @param {string} [props.supportingText]
 * @param {React.ReactNode|React.ComponentType} [props.icon]
 * @param {{ label: string, variant?: 'neutral'|'success'|'warning'|'danger'|'info' }} [props.badge]
 * @param {string} [props.className='']
 */
export function KpiCard({
  label,
  value,
  supportingText,
  icon,
  badge,
  className = '',
}) {
  const renderIcon = () => {
    if (!icon) return null;
    if (React.isValidElement(icon)) return icon;
    const IconComponent = icon;
    return <IconComponent className="ui-icon ui-icon-sm" aria-hidden="true" />;
  };

  return (
    <Card padding="md" className={`flex flex-col gap-2 ${className}`.trim()}>
      <div className="flex items-center justify-between gap-2">
        <span className="ui-section-header truncate">{label}</span>
        {renderIcon()}
      </div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[16px] font-semibold leading-tight text-[var(--color-text-primary)]">
          {value}
        </span>
        {badge && <Badge label={badge.label} variant={badge.variant ?? 'neutral'} size="sm" />}
      </div>
      {supportingText && <span className="ui-caption">{supportingText}</span>}
    </Card>
  );
}

export default KpiCard;
