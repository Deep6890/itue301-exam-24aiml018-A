import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarCheck2, CalendarPlus, CalendarX, CheckCircle2 } from 'lucide-react';
import {
  AppointmentCard,
  AppointmentFilters,
  Button,
  ConfirmDialog,
  Divider,
  EmptyState,
  ErrorMessage,
  Skeleton,
  StatGroup,
  Toast,
} from '../components/index.js';
import { appointmentService } from '../services/index.js';
import { useAuth } from '../hooks/useAuth.js';
import { formatDateDDMMYYYY } from '../utils/appointmentUtils.js';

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
 * Manages patient appointments with search, status/type filtering,
 * confirmation modal before cancellation, and local state updates.
 */
export function MyAppointmentsPage() {
  const navigate = useNavigate();
  const { token, logout } = useAuth();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [visitTypeFilter, setVisitTypeFilter] = useState('All');

  const [cancelTarget, setCancelTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState('');
  const [toast, setToast] = useState(null);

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

  const statsItems = useMemo(() => {
    const total = appointments.length;
    const booked = appointments.filter((a) => a.status === 'booked').length;
    const completed = appointments.filter((a) => a.status === 'completed').length;
    return [
      {
        id: 'total',
        label: 'Total Visits',
        value: total,
        icon: CalendarCheck2,
      },
      {
        id: 'booked',
        label: 'Upcoming Booked',
        value: booked,
        badge: booked > 0 ? { label: 'Active', variant: 'info' } : undefined,
      },
      {
        id: 'completed',
        label: 'Completed',
        value: completed,
        icon: CheckCircle2,
      },
    ];
  }, [appointments]);

  const hasActiveFilters = Boolean(
    searchQuery.trim() || statusFilter !== 'All' || visitTypeFilter !== 'All'
  );

  const filteredAppointments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return appointments.filter((a) => {
      const matchesStatus = statusFilter === 'All' || a.status === statusFilter;
      const matchesType =
        visitTypeFilter === 'All' || a.visitType === visitTypeFilter;
      const doctorLabel = (a.doctorName ?? a.doctorId?.name ?? '').toLowerCase();
      const apptNoLabel = (a.appointmentNo ?? '').toLowerCase();
      const matchesSearch =
        !query || apptNoLabel.includes(query) || doctorLabel.includes(query);
      return matchesStatus && matchesType && matchesSearch;
    });
  }, [appointments, statusFilter, visitTypeFilter, searchQuery]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
    setVisitTypeFilter('All');
  };

  const handleRequestCancel = (appointmentNo) => {
    const target = appointments.find((a) => a.appointmentNo === appointmentNo);
    if (!target || target.status !== 'booked') return;
    setCancelError('');
    setCancelTarget(target);
  };

  const handleConfirmCancel = async () => {
    if (!cancelTarget || cancelling) return;
    const targetNo = cancelTarget.appointmentNo;
    const targetId = cancelTarget._id ?? cancelTarget.id ?? targetNo;

    setCancelling(true);
    setCancelError('');

    try {
      const response = await appointmentService.cancelAppointment(targetId, token);
      const updated = response?.appointment ?? response?.data ?? response;

      setAppointments((prev) =>
        prev.map((item) => {
          if (item.appointmentNo !== targetNo) return item;
          if (updated && typeof updated === 'object' && updated.status) {
            return { ...item, ...updated };
          }
          return { ...item, status: 'cancelled' };
        })
      );
      setCancelTarget(null);
      setToast({
        variant: 'info',
        message: `Appointment ${targetNo} has been cancelled.`,
      });
    } catch (err) {
      if (err?.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }
      setCancelError(err?.message || 'Unable to cancel appointment. Please try again.');
      setCancelTarget(null);
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h1 className="m-0 text-[18px] font-semibold text-[var(--color-text-primary)]">
            My Appointments
          </h1>
          <p className="m-0 ui-caption">
            Review upcoming bookings, filter visit history, or cancel scheduled slots.
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          leadingIcon={CalendarPlus}
          onClick={() => navigate('/book')}
        >
          New Appointment
        </Button>
      </div>

      {!loading && !error && <StatGroup items={statsItems} />}

      <AppointmentFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        status={statusFilter}
        onStatusChange={setStatusFilter}
        statusOptions={STATUS_FILTER_OPTIONS}
        visitType={visitTypeFilter}
        onVisitTypeChange={setVisitTypeFilter}
        visitTypeOptions={VISIT_TYPE_FILTER_OPTIONS}
        onClearFilters={handleClearFilters}
        hasActiveFilters={hasActiveFilters}
        disabled={loading}
      />

      <Divider />

      {toast && (
        <Toast
          message={toast.message}
          variant={toast.variant}
          onDismiss={() => setToast(null)}
        />
      )}

      {cancelError && <ErrorMessage message={cancelError} />}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="p-4 rounded-[var(--radius-floating)] border border-[var(--color-border)] flex flex-col gap-3"
            >
              <div className="flex justify-between">
                <Skeleton variant="rect" width="120px" height="22px" />
                <Skeleton variant="rect" width="72px" height="22px" />
              </div>
              <Skeleton variant="text" width="60%" height="16px" />
              <Skeleton variant="text" width="80%" height="12px" />
            </div>
          ))}
        </div>
      ) : error ? (
        <ErrorMessage message={error} onRetry={loadAppointments} />
      ) : filteredAppointments.length === 0 ? (
        <EmptyState
          title={
            appointments.length === 0
              ? 'No appointments yet'
              : 'No matching appointments'
          }
          description={
            appointments.length === 0
              ? 'Book your first clinic consultation to see it listed here.'
              : 'Try adjusting your search or filter criteria.'
          }
          icon={CalendarX}
          actionLabel={
            appointments.length === 0 ? 'Book Appointment' : 'Clear Filters'
          }
          onAction={
            appointments.length === 0
              ? () => navigate('/book')
              : handleClearFilters
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredAppointments.map((appointment) => (
            <AppointmentCard
              key={appointment._id ?? appointment.id ?? appointment.appointmentNo}
              appointmentNo={appointment.appointmentNo}
              doctorName={
                appointment.doctorName ?? appointment.doctorId?.name ?? ''
              }
              specialization={
                appointment.specialization ??
                appointment.doctorId?.specialization ??
                ''
              }
              date={appointment.date}
              timeSlot={appointment.timeSlot}
              visitType={appointment.visitType}
              status={appointment.status}
              fee={appointment.fee ?? appointment.payableFee}
              onCancel={handleRequestCancel}
              cancelling={
                cancelling &&
                cancelTarget?.appointmentNo === appointment.appointmentNo
              }
            />
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        onConfirm={handleConfirmCancel}
        title="Cancel Appointment?"
        description={
          cancelTarget
            ? `Cancel appointment ${cancelTarget.appointmentNo} with ${
                cancelTarget.doctorName ?? cancelTarget.doctorId?.name ?? 'doctor'
              } on ${formatDateDDMMYYYY(cancelTarget.date)} at ${
                cancelTarget.timeSlot
              }? This slot will be released for other patients.`
            : ''
        }
        confirmLabel="Yes, Cancel Appointment"
        cancelLabel="Keep Appointment"
        confirmVariant="danger"
        loading={cancelling}
      />
    </div>
  );
}

export default MyAppointmentsPage;
