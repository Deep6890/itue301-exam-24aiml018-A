import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ClipboardList,
  Clock,
  Phone,
  RefreshCw,
  Stethoscope,
  User,
  Video,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  Divider,
  EmptyState,
  ErrorMessage,
  SearchInput,
  Select,
  Skeleton,
  StatGroup,
  Toast,
} from '../components/index.js';
import { appointmentService, doctorService } from '../services/index.js';
import { useAuth } from '../hooks/useAuth.js';
import {
  formatDateDDMMYYYY,
  getStatusBadgeVariant,
} from '../utils/appointmentUtils.js';

const NEXT_STATUS_ACTION = {
  booked: { nextStatus: 'checked-in', label: 'Check In' },
  'checked-in': { nextStatus: 'in-consultation', label: 'Start Consultation' },
  'in-consultation': { nextStatus: 'completed', label: 'Complete Visit' },
};

const DOCTOR_STATUS_OPTIONS = [
  { value: 'All', label: 'All statuses' },
  { value: 'booked', label: 'booked' },
  { value: 'checked-in', label: 'checked-in' },
  { value: 'in-consultation', label: 'in-consultation' },
  { value: 'completed', label: 'completed' },
  { value: 'cancelled', label: 'cancelled' },
];

/**
 * Lazy-loaded DoctorPanel at route '/doctor' restricted to role === 'doctor'.
 * Displays real clinic appointments with single-step forward status progression
 * (booked -> checked-in -> in-consultation -> completed) and doctor availability toggles.
 */
export function DoctorPanel() {
  const navigate = useNavigate();
  const { token, logout } = useAuth();

  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [updatingId, setUpdatingId] = useState(null);
  const [togglingDoctorId, setTogglingDoctorId] = useState(null);
  const [actionError, setActionError] = useState('');
  const [toast, setToast] = useState(null);

  const loadPanelData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [apptResponse, docResponse] = await Promise.all([
        appointmentService.getDoctorAppointments(token),
        doctorService.getDoctors(token),
      ]);

      const apptList = Array.isArray(apptResponse)
        ? apptResponse
        : apptResponse?.appointments ?? apptResponse?.data ?? [];
      const docList = Array.isArray(docResponse)
        ? docResponse
        : docResponse?.doctors ?? docResponse?.data ?? [];

      setAppointments(apptList);
      setDoctors(docList);
    } catch (err) {
      if (err?.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }
      setError(err?.message || 'Unable to load doctor workspace.');
    } finally {
      setLoading(false);
    }
  }, [token, logout, navigate]);

  useEffect(() => {
    loadPanelData();
  }, [loadPanelData]);

  const statsItems = useMemo(() => {
    const booked = appointments.filter((a) => a.status === 'booked').length;
    const checkedIn = appointments.filter((a) => a.status === 'checked-in').length;
    const inConsult = appointments.filter(
      (a) => a.status === 'in-consultation'
    ).length;
    const completed = appointments.filter((a) => a.status === 'completed').length;

    return [
      { id: 'booked', label: 'Booked', value: booked, badge: { label: 'Waiting', variant: 'info' } },
      { id: 'checked-in', label: 'Checked-in', value: checkedIn, badge: { label: 'Ready', variant: 'warning' } },
      { id: 'in-consultation', label: 'In Consultation', value: inConsult },
      { id: 'completed', label: 'Completed', value: completed, badge: { label: 'Done', variant: 'success' } },
    ];
  }, [appointments]);

  const filteredAppointments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return appointments.filter((a) => {
      const matchesStatus = statusFilter === 'All' || a.status === statusFilter;
      const apptNo = (a.appointmentNo ?? '').toLowerCase();
      const patient = (a.patientName ?? a.patientId?.name ?? '').toLowerCase();
      const doctor = (a.doctorName ?? a.doctorId?.name ?? '').toLowerCase();
      const matchesQuery =
        !query ||
        apptNo.includes(query) ||
        patient.includes(query) ||
        doctor.includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [appointments, statusFilter, searchQuery]);

  const handleAdvanceStatus = async (appointment) => {
    const transition = NEXT_STATUS_ACTION[appointment.status];
    if (!transition || updatingId) return;

    const id = appointment._id ?? appointment.id;
    setUpdatingId(id);
    setActionError('');

    try {
      const response = await appointmentService.updateAppointmentStatus(
        id,
        transition.nextStatus,
        token
      );
      const updated = response?.appointment ?? response?.data ?? response;

      setAppointments((prev) =>
        prev.map((item) => {
          if ((item._id ?? item.id) !== id) return item;
          return {
            ...item,
            status: updated?.status ?? transition.nextStatus,
          };
        })
      );

      setToast({
        variant: 'success',
        message: `${appointment.appointmentNo} moved to ${transition.nextStatus}.`,
      });
    } catch (err) {
      if (err?.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }
      setActionError(err?.message || 'Unable to update appointment status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleToggleDoctorAvailability = async (doctor) => {
    const id = doctor._id ?? doctor.id;
    if (!id || togglingDoctorId) return;

    setTogglingDoctorId(id);
    setActionError('');

    try {
      const response = await doctorService.updateAvailability(
        id,
        { isAvailable: !doctor.isAvailable },
        token
      );
      const updatedDoc = response?.doctor ?? response?.data ?? response;

      setDoctors((prev) =>
        prev.map((d) =>
          (d._id ?? d.id) === id
            ? { ...d, isAvailable: updatedDoc?.isAvailable ?? !d.isAvailable }
            : d
        )
      );
      setToast({
        variant: 'info',
        message: `${doctor.name} marked as ${
          updatedDoc?.isAvailable ? 'Available' : 'Unavailable'
        }.`,
      });
    } catch (err) {
      if (err?.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }
      setActionError(err?.message || 'Unable to update doctor availability.');
    } finally {
      setTogglingDoctorId(null);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h1 className="m-0 text-[18px] font-semibold text-[var(--color-text-primary)]">
            Doctor Panel
          </h1>
          <p className="m-0 ui-caption">
            Progress active consultations and manage doctor availability status.
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          leadingIcon={RefreshCw}
          disabled={loading}
          onClick={loadPanelData}
        >
          Refresh Queue
        </Button>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          variant={toast.variant}
          onDismiss={() => setToast(null)}
        />
      )}

      {actionError && <ErrorMessage message={actionError} />}

      {!loading && !error && <StatGroup items={statsItems} />}

      {/* Compact Doctor Availability Controls */}
      {!loading && !error && doctors.length > 0 && (
        <section className="flex flex-col gap-2">
          <span className="ui-section-header">Doctor Availability Status</span>
          <div className="flex flex-wrap gap-2">
            {doctors.map((doc) => {
              const docId = doc._id ?? doc.id;
              return (
                <button
                  key={docId}
                  type="button"
                  disabled={togglingDoctorId === docId}
                  onClick={() => handleToggleDoctorAvailability(doc)}
                  className="ui-btn ui-btn-sm"
                >
                  <Stethoscope className="ui-icon ui-icon-sm" aria-hidden="true" />
                  <span>{doc.name}</span>
                  <Badge
                    label={doc.isAvailable ? 'Available' : 'Unavailable'}
                    variant={doc.isAvailable ? 'success' : 'neutral'}
                    size="sm"
                  />
                </button>
              );
            })}
          </div>
        </section>
      )}

      <Divider />

      <div className="grid grid-cols-1 md:grid-cols-[1fr_200px] gap-3 items-end">
        <div className="ui-field">
          <span className="ui-field-label">Search Queue</span>
          <SearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            onClear={() => setSearchQuery('')}
            placeholder="Appointment no., patient, or doctor..."
            ariaLabel="Search doctor queue"
            disabled={loading}
          />
        </div>
        <Select
          label="Status Filter"
          value={statusFilter}
          onChange={setStatusFilter}
          options={DOCTOR_STATUS_OPTIONS}
          disabled={loading}
        />
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="p-4 rounded-[var(--radius-floating)] border border-[var(--color-border)] flex flex-col gap-2.5"
            >
              <Skeleton variant="rect" width="140px" height="22px" />
              <Skeleton variant="text" width="55%" height="15px" />
              <Skeleton variant="text" width="75%" height="12px" />
            </div>
          ))}
        </div>
      ) : error ? (
        <ErrorMessage message={error} onRetry={loadPanelData} />
      ) : filteredAppointments.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No appointments in queue"
          description="Matching clinic appointments will appear here when booked."
        />
      ) : (
        <div className="flex flex-col gap-3">
          {filteredAppointments.map((appointment) => {
            const id = appointment._id ?? appointment.id;
            const transition = NEXT_STATUS_ACTION[appointment.status];
            const patientName =
              appointment.patientName ?? appointment.patientId?.name ?? 'Patient';
            const patientPhone =
              appointment.patientPhone ?? appointment.patientId?.phone ?? '';
            const doctorName =
              appointment.doctorName ?? appointment.doctorId?.name ?? '';
            const isVideo =
              String(appointment.visitType ?? '').toLowerCase() === 'video';

            return (
              <Card
                key={id ?? appointment.appointmentNo}
                padding="lg"
                className="flex flex-col gap-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="ui-chip font-mono text-[var(--color-text-primary)]">
                      {appointment.appointmentNo}
                    </span>
                    {isVideo && (
                      <Badge label="VIDEO" variant="info" size="sm" icon={Video} />
                    )}
                    <span className="ui-chip">{appointment.visitType}</span>
                  </div>
                  <Badge
                    label={appointment.status}
                    variant={getStatusBadgeVariant(appointment.status)}
                    size="sm"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <User className="ui-icon ui-icon-sm" aria-hidden="true" />
                      <span className="text-[14px] font-semibold text-[var(--color-text-primary)]">
                        {patientName}
                      </span>
                      {patientPhone && (
                        <span className="inline-flex items-center gap-1 ui-caption">
                          <Phone className="w-3 h-3" aria-hidden="true" />
                          {patientPhone}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-[12px] text-[var(--color-text-secondary)]">
                      {doctorName && (
                        <span className="inline-flex items-center gap-1">
                          <Stethoscope className="ui-icon ui-icon-sm" aria-hidden="true" />
                          {doctorName}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="ui-icon ui-icon-sm" aria-hidden="true" />
                        {formatDateDDMMYYYY(appointment.date)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="ui-icon ui-icon-sm" aria-hidden="true" />
                        {appointment.timeSlot}
                      </span>
                    </div>
                  </div>

                  {transition && (
                    <Button
                      variant="primary"
                      size="sm"
                      loading={updatingId === id}
                      trailingIcon={ArrowRight}
                      onClick={() => handleAdvanceStatus(appointment)}
                    >
                      {transition.label}
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default DoctorPanel;
