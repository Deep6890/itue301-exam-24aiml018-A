import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarX } from 'lucide-react';
import {
  AppointmentCard,
  AppointmentFilters,
  Card,
  EmptyState,
  ErrorMessage,
  LoadingIndicator,
} from '../components/index.js';
import { appointmentService } from '../services/index.js';
import { useAuth } from '../hooks/useAuth.js';

const STATUS_FILTER_OPTIONS = [
  { value: 'All', label: 'All' },
  { value: 'booked', label: 'booked' },
  { value: 'checked-in', label: 'checked-in' },
  { value: 'in-consultation', label: 'in-consultation' },
  { value: 'completed', label: 'completed' },
  { value: 'cancelled', label: 'cancelled' },
];

const VISIT_TYPE_FILTER_OPTIONS = [
  { value: 'All', label: 'All' },
  { value: 'in-person', label: 'in-person' },
  { value: 'video', label: 'video' },
];

/**
 * Protected MyAppointmentsPage at route '/my-appointments'.
 * Fetches patient appointments on mount, applies client-side filters,
 * and handles cancellation of booked appointments.
 */
export function MyAppointmentsPage() {
  const navigate = useNavigate();
  const { token, logout } = useAuth();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [statusFilter, setStatusFilter] = useState('All');
  const [visitTypeFilter, setVisitTypeFilter] = useState('All');
  const [cancellingNo, setCancellingNo] = useState(null);
  const [cancelError, setCancelError] = useState('');

  const loadAppointments = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await appointmentService.getMyAppointments(token);
      const list = Array.isArray(response)
        ? response
        : response?.appointments ?? response?.data ?? [];
      setAppointments(list);
    } catch (err) {
      if (err?.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }
      setError('Unable to load your appointments. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [token, logout, navigate]);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const filteredAppointments = useMemo(
    () =>
      appointments.filter(
        (a) =>
          (statusFilter === 'All' || a.status === statusFilter) &&
          (visitTypeFilter === 'All' || a.visitType === visitTypeFilter)
      ),
    [appointments, statusFilter, visitTypeFilter]
  );

  const handleCancel = async (appointmentNo) => {
    const target = appointments.find((a) => a.appointmentNo === appointmentNo);
    if (!target || target.status !== 'booked' || cancellingNo) return;

    const targetId = target._id ?? target.id ?? target.appointmentNo;
    setCancellingNo(appointmentNo);
    setCancelError('');

    try {
      const response = await appointmentService.cancelAppointment(targetId, token);
      const updated = response?.appointment ?? response?.data ?? response;

      setAppointments((prev) =>
        prev.map((item) => {
          if (item.appointmentNo !== appointmentNo) return item;
          if (updated && typeof updated === 'object' && updated.status) {
            return { ...item, ...updated };
          }
          return { ...item, status: 'cancelled' };
        })
      );
    } catch (err) {
      if (err?.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }
      setCancelError(err?.message || 'Unable to cancel appointment. Please try again.');
    } finally {
      setCancellingNo(null);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="m-0 ui-title">My Appointments</h1>
        <p className="m-0 ui-caption">
          View, filter, and manage your clinic appointments.
        </p>
      </div>

      <Card padding="lg">
        <AppointmentFilters
          status={statusFilter}
          onStatusChange={setStatusFilter}
          statusOptions={STATUS_FILTER_OPTIONS}
          visitType={visitTypeFilter}
          onVisitTypeChange={setVisitTypeFilter}
          visitTypeOptions={VISIT_TYPE_FILTER_OPTIONS}
          disabled={loading}
        />
      </Card>

      {cancelError && <ErrorMessage message={cancelError} />}

      {loading ? (
        <div className="py-8 flex justify-center">
          <LoadingIndicator label="Loading appointments..." />
        </div>
      ) : error ? (
        <ErrorMessage message={error} onRetry={loadAppointments} />
      ) : filteredAppointments.length === 0 ? (
        <EmptyState
          title="No appointments found"
          description="No appointments match the selected filters."
          icon={CalendarX}
        />
      ) : (
        <div className="flex flex-col gap-3">
          {filteredAppointments.map((appointment) => (
            <AppointmentCard
              key={appointment._id ?? appointment.id ?? appointment.appointmentNo}
              appointmentNo={appointment.appointmentNo}
              doctorName={appointment.doctorName ?? appointment.doctor?.name ?? ''}
              date={appointment.date}
              timeSlot={appointment.timeSlot}
              visitType={appointment.visitType}
              status={appointment.status}
              fee={appointment.fee ?? appointment.payableFee}
              onCancel={handleCancel}
              cancelling={cancellingNo === appointment.appointmentNo}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MyAppointmentsPage;
