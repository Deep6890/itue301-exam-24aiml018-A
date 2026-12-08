import React from 'react';
import { ClipboardList } from 'lucide-react';
import { Card, EmptyState } from '../components/index.js';

/**
 * Lazy-loaded DoctorPanel at route '/doctor' restricted to role === 'doctor'.
 * Displays heading and status-update placeholder per specification.
 */
export function DoctorPanel() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="m-0 ui-title">Doctor Panel</h1>
        <p className="m-0 ui-caption">
          Clinical workspace for appointment status updates.
        </p>
      </div>

      <Card padding="lg">
        <EmptyState
          icon={ClipboardList}
          title="Appointment Status Updates"
          description="Appointment status update tools will appear here."
        />
      </Card>
    </div>
  );
}

export default DoctorPanel;
