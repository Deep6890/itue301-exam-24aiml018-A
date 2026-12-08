import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookingActionsSection,
  BookingDateSection,
  BookingDoctorSection,
  BookingFeeSummary,
  BookingTimeSlotSection,
  BookingVisitTypeSection,
} from '../components/index.js';
import { defaultCalendarHelper } from '../classes/CalendarHelper.js';
import { appointmentService, doctorService } from '../services/index.js';
import { useAuth } from '../hooks/useAuth.js';
import { calculatePayableFee } from '../utils/appointmentUtils.js';

const ALLOWED_TIME_SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
];

const VISIT_TYPE_OPTIONS = [
  {
    value: 'in-person',
    label: 'In-person',
    description: '100% of consultation fee',
  },
  {
    value: 'video',
    label: 'Video',
    description: '80% of consultation fee',
  },
];

/**
 * Protected BookAppointmentPage at route '/book'.
 * Owns doctor directory loading, controlled booking inputs, live fee derivation,
 * and appointment submission.
 */
export function BookAppointmentPage() {
  const navigate = useNavigate();
  const { token, logout } = useAuth();

  const [doctors, setDoctors] = useState([]);
  const [doctorsLoading, setDoctorsLoading] = useState(true);
  const [doctorsError, setDoctorsError] = useState('');
  const [doctorSearch, setDoctorSearch] = useState('');

  const [selectedDoctorId, setSelectedDoctorId] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [visitType, setVisitType] = useState('in-person');

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [bookedAppointmentNo, setBookedAppointmentNo] = useState('');

  const fetchDoctors = useCallback(async () => {
    setDoctorsLoading(true);
    setDoctorsError('');
    try {
      const response = await doctorService.getDoctors(token);
      const list = Array.isArray(response)
        ? response
        : response?.doctors ?? response?.data ?? [];
      setDoctors(list);
    } catch (err) {
      if (err?.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }
      setDoctorsError(err?.message || 'Unable to load doctors. Please try again.');
    } finally {
      setDoctorsLoading(false);
    }
  }, [token, logout, navigate]);

  useEffect(() => {
    fetchDoctors();
  }, [fetchDoctors]);

  const filteredDoctors = useMemo(() => {
    const query = doctorSearch.trim().toLowerCase();
    if (!query) return doctors;
    return doctors.filter(
      (doc) =>
        doc.name?.toLowerCase().includes(query) ||
        doc.specialization?.toLowerCase().includes(query)
    );
  }, [doctors, doctorSearch]);

  const selectedDoctor = useMemo(
    () =>
      doctors.find((doc) => (doc._id ?? doc.id) === selectedDoctorId) ?? null,
    [doctors, selectedDoctorId]
  );

  // Derived during render rather than stored in separate state
  const payableFee = selectedDoctor
    ? calculatePayableFee(selectedDoctor.consultationFee, visitType)
    : null;

  const visitTypeLabel =
    VISIT_TYPE_OPTIONS.find((opt) => opt.value === visitType)?.label ?? '';

  const handleSelectDoctor = (doctor) => {
    const id = doctor._id ?? doctor.id;
    setSelectedDoctorId(id);
    setFieldErrors((prev) => ({ ...prev, doctor: '' }));
    setSubmitError('');
    setBookedAppointmentNo('');
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    setFieldErrors((prev) => ({ ...prev, date: '' }));
    setSubmitError('');
    setBookedAppointmentNo('');
  };

  const handleTimeChange = (time) => {
    setSelectedTimeSlot(time);
    setFieldErrors((prev) => ({ ...prev, timeSlot: '' }));
    setSubmitError('');
    setBookedAppointmentNo('');
  };

  const handleVisitTypeChange = (value) => {
    setVisitType(value);
    setFieldErrors((prev) => ({ ...prev, visitType: '' }));
    setSubmitError('');
    setBookedAppointmentNo('');
  };

  const handleReset = () => {
    setSelectedDoctorId(null);
    setSelectedDate(null);
    setSelectedTimeSlot('');
    setVisitType('in-person');
    setFieldErrors({});
    setSubmitError('');
    setBookedAppointmentNo('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = {};
    if (!selectedDoctorId) nextErrors.doctor = 'Please select an available doctor.';
    if (!selectedDate) nextErrors.date = 'Please select an appointment date.';
    if (!selectedTimeSlot) nextErrors.timeSlot = 'Please select a time slot.';
    if (!visitType) nextErrors.visitType = 'Please select a visit type.';

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    setBookedAppointmentNo('');

    try {
      const payload = {
        doctorId: selectedDoctorId,
        date: defaultCalendarHelper.toDateKey(selectedDate),
        timeSlot: selectedTimeSlot,
        visitType,
      };
      const response = await appointmentService.bookAppointment(payload, token);
      const appointmentNo =
        response?.appointmentNo ??
        response?.appointment?.appointmentNo ??
        response?.data?.appointmentNo ??
        '';
      setBookedAppointmentNo(appointmentNo);
    } catch (err) {
      if (err?.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }
      if (err?.status === 409) {
        setSubmitError(
          err?.message ||
            'The selected doctor and time slot are already booked. Please choose another slot.'
        );
      } else {
        setSubmitError(err?.message || 'Unable to book appointment. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="m-0 ui-title">Book Appointment</h1>
        <p className="m-0 ui-caption">
          Choose an available doctor, date, time slot, and visit type.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <BookingDoctorSection
          doctors={filteredDoctors}
          selectedDoctorId={selectedDoctorId}
          onSelect={handleSelectDoctor}
          loading={doctorsLoading}
          error={doctorsError}
          onRetry={fetchDoctors}
          fieldError={fieldErrors.doctor}
          searchQuery={doctorSearch}
          onSearchChange={setDoctorSearch}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <BookingDateSection
            selectedDate={selectedDate}
            onDateChange={handleDateChange}
            disablePastDates
            disabled={submitting}
            error={fieldErrors.date}
          />

          <BookingVisitTypeSection
            options={VISIT_TYPE_OPTIONS}
            value={visitType}
            onChange={handleVisitTypeChange}
            disabled={submitting}
            error={fieldErrors.visitType}
          />
        </div>

        <BookingTimeSlotSection
          slots={ALLOWED_TIME_SLOTS}
          selectedTime={selectedTimeSlot}
          onTimeChange={handleTimeChange}
          disabled={submitting}
          error={fieldErrors.timeSlot}
        />

        <BookingFeeSummary
          payableFee={payableFee}
          consultationFee={selectedDoctor?.consultationFee}
          doctorName={selectedDoctor?.name}
          visitTypeLabel={visitTypeLabel}
          supportingText={
            selectedDoctor
              ? visitType === 'video'
                ? '20% video consultation discount applied'
                : 'Standard in-person consultation fee'
              : 'Select a doctor to view payable fee'
          }
        />

        <BookingActionsSection
          loading={submitting}
          disabled={doctorsLoading}
          error={submitError}
          appointmentNo={bookedAppointmentNo}
          onReset={handleReset}
        />
      </form>
    </div>
  );
}

export default BookAppointmentPage;
