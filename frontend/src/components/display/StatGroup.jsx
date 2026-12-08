import React from 'react';
import { KpiCard } from './KpiCard.jsx';

/**
 * Renders a responsive group of presentation-only KPI cards from supplied items.
 *
 * @param {Object} props
 * @param {Array<{ id?: string, label: string, value: string|number, supportingText?: string, icon?: React.ReactNode|React.ComponentType, badge?: Object }>} [props.items=[]]
 * @param {string} [props.className='']
 */
export function StatGroup({ items = [], className = '' }) {
  if (!items.length) return null;

  return (
    <div className={`ui-stat-grid ${className}`.trim()}>
      {items.map((item, index) => (
        <KpiCard
          key={item.id ?? `${item.label}-${index}`}
          label={item.label}
          value={item.value}
          supportingText={item.supportingText}
          icon={item.icon}
          badge={item.badge}
        />
      ))}
    </div>
  );
}

export default StatGroup;
