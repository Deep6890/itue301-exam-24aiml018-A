import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookingActionsSection,
  BookingDateSection,
  BookingDoctorSection,
  BookingFeeSummary,
  BookingTimeSlotSection,
  BookingVisitTypeSection,
  Divider,
  Toast,
} from '../components/index.js';
import { defaultCalendarHelper } from '../classes/CalendarHelper.js';
import { appointmentService, doctorService } from '../services/index.js';
import { useAuth } from '../hooks/useAuth.js';
import {
  calculatePayableFee,
  formatDateDDMMYYYY,
} from '../utils/appointmentUtils.js';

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
    label: 'In-person Consultation',
    description: '100% of consultation fee',
  },
  {
    value: 'video',
    label: 'Video Consultation',
    description: '80% of consultation fee',
  },
];

/**
 * Protected BookAppointmentPage at route '/book'.
 * Guided SaaS booking experience with live doctor/date slot availability,
 * specialization filtering, instant fee derivation, and sticky booking summary.
 */
export function BookAppointmentPage() {
  const navigate = useNavigate();
  const { token, logout } = useAuth();

  const [doctors, setDoctors] = useState([]);
  const [doctorsLoading, setDoctorsLoading] = useState(true);
  const [doctorsError, setDoctorsError] = useState('');
  const [doctorSearch, setDoctorSearch] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('All');

  const [selectedDoctorId, setSelectedDoctorId] = useState(null);
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [visitType, setVisitType] = useState('in-person');

  const [occupiedSlots, setOccupiedSlots] = useState([]);
  const [doctorAvailableForDate, setDoctorAvailableForDate] = useState(true);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [availabilityError, setAvailabilityError] = useState('');
  const [unavailableFeedback, setUnavailableFeedback] = useState('');

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmation, setConfirmation] = useState(null);
  const [toast, setToast] = useState(null);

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

  const specializationOptions = useMemo(() => {
    const unique = Array.from(
      new Set(doctors.map((d) => d.specialization).filter(Boolean))
    ).sort();
    if (unique.length === 0) return [];
    return [
      { value: 'All', label: 'All specializations' },
      ...unique.map((spec) => ({ value: spec, label: spec })),
    ];
  }, [doctors]);

  const filteredDoctors = useMemo(() => {
    const query = doctorSearch.trim().toLowerCase();
    return doctors.filter((doc) => {
      const matchesQuery =
        !query ||
        doc.name?.toLowerCase().includes(query) ||
        doc.specialization?.toLowerCase().includes(query);
      const matchesSpec =
        selectedSpecialization === 'All' ||
        doc.specialization === selectedSpecialization;
      return matchesQuery && matchesSpec;
    });
  }, [doctors, doctorSearch, selectedSpecialization]);

  const selectedDoctor = useMemo(
    () =>
      doctors.find((doc) => (doc._id ?? doc.id) === selectedDoctorId) ?? null,
    [doctors, selectedDoctorId]
  );

  const selectedDateKey = useMemo(
    () => (selectedDate ? defaultCalendarHelper.toDateKey(selectedDate) : ''),
    [selectedDate]
  );

  const fetchSlotAvailability = useCallback(async () => {
    if (!selectedDoctorId || !selectedDateKey) {
      setOccupiedSlots([]);
      setDoctorAvailableForDate(true);
      setAvailabilityError('');
      return;
    }

    setAvailabilityLoading(true);
    setAvailabilityError('');
    setUnavailableFeedback('');

    try {
      const data = await doctorService.getDoctorAvailability(
        selectedDoctorId,
        selectedDateKey,
        token
      );
      const occupied = Array.isArray(data?.occupiedSlots)
        ? data.occupiedSlots
        : [];
      const docAvailable =
        data?.isAvailable !== undefined ? Boolean(data.isAvailable) : true;

      setOccupiedSlots(occupied);
      setDoctorAvailableForDate(docAvailable);

      setSelectedTimeSlot((prev) => {
        if (!prev) return '';
        if (!docAvailable || occupied.includes(prev)) return '';
        return prev;
      });
    } catch (err) {
      if (err?.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }
      setAvailabilityError(
        err?.message || 'Unable to check slot availability for this date.'
      );
      setOccupiedSlots([]);
    } finally {
      setAvailabilityLoading(false);
    }
  }, [selectedDoctorId, selectedDateKey, token, logout, navigate]);

  useEffect(() => {
    fetchSlotAvailability();
  }, [fetchSlotAvailability]);

  const slotItems = useMemo(() => {
    if (!selectedDoctor || !selectedDateKey) {
      return ALLOWED_TIME_SLOTS.map((time) => ({
        time,
        disabled: true,
        supportingText: 'Select doctor & date',
      }));
    }

    if (!doctorAvailableForDate || !selectedDoctor.isAvailable) {
      return ALLOWED_TIME_SLOTS.map((time) => ({
        time,
        disabled: true,
        supportingText: 'Unavailable',
      }));
    }

    return ALLOWED_TIME_SLOTS.map((time) => {
      const isOccupied = occupiedSlots.includes(time);
      return {
        time,
        disabled: isOccupied,
        supportingText: isOccupied ? 'Booked' : 'Open',
      };
    });
  }, [selectedDoctor, selectedDateKey, doctorAvailableForDate, occupiedSlots]);

  const slotStatusSummary = useMemo(() => {
    if (!selectedDoctor || !selectedDateKey) {
      return { label: 'Select doctor & date', variant: 'neutral' };
    }
    if (!doctorAvailableForDate || !selectedDoctor.isAvailable) {
      return { label: 'Doctor unavailable', variant: 'danger' };
    }
    const bookedCount = occupiedSlots.length;
    const openCount = Math.max(0, ALLOWED_TIME_SLOTS.length - bookedCount);
    if (openCount === 0) {
      return { label: 'Fully booked', variant: 'danger' };
    }
    return {
      label: `${openCount} available · ${bookedCount} booked`,
      variant: 'success',
    };
  }, [selectedDoctor, selectedDateKey, doctorAvailableForDate, occupiedSlots]);

  // Derived during render rather than stored in separate state
  const payableFee = selectedDoctor
    ? calculatePayableFee(selectedDoctor.consultationFee, visitType)
    : null;

  const visitTypeLabel =
    VISIT_TYPE_OPTIONS.find((opt) => opt.value === visitType)?.label ?? '';

  const isReadyToBook = Boolean(
    selectedDoctorId &&
      selectedDoctor?.isAvailable &&
      doctorAvailableForDate &&
      selectedDateKey &&
      selectedTimeSlot &&
      visitType &&
      !availabilityLoading &&
      !availabilityError
  );

  const handleSelectDoctor = (doctor) => {
    const id = doctor._id ?? doctor.id;
    setSelectedDoctorId(id);
    setFieldErrors((prev) => ({ ...prev, doctor: '' }));
    setSubmitError('');
    setConfirmation(null);
    setUnavailableFeedback('');
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    setFieldErrors((prev) => ({ ...prev, date: '' }));
    setSubmitError('');
    setConfirmation(null);
    setUnavailableFeedback('');
  };

  const handleTimeChange = (time) => {
    setSelectedTimeSlot(time);
    setFieldErrors((prev) => ({ ...prev, timeSlot: '' }));
    setSubmitError('');
    setConfirmation(null);
    setUnavailableFeedback('');
  };

  const handleUnavailableSlotClick = (time, reason) => {
    if (!selectedDoctor || !selectedDateKey) {
      setUnavailableFeedback('Please select an available doctor and date first.');
      return;
    }
    if (!doctorAvailableForDate || !selectedDoctor.isAvailable) {
      setUnavailableFeedback(
        `${selectedDoctor.name} is currently unavailable for booking.`
      );
      return;
    }
    setUnavailableFeedback(
      `Slot ${time} is ${reason ? reason.toLowerCase() : 'unavailable'} for this date. Please choose an open slot.`
    );
  };

  const handleVisitTypeChange = (value) => {
    setVisitType(value);
    setFieldErrors((prev) => ({ ...prev, visitType: '' }));
    setSubmitError('');
    setConfirmation(null);
  };

  const handleReset = () => {
    setSelectedDoctorId(null);
    setSelectedDate(new Date());
    setSelectedTimeSlot('');
    setVisitType('in-person');
    setFieldErrors({});
    setSubmitError('');
    setConfirmation(null);
    setUnavailableFeedback('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = {};
    if (!selectedDoctorId) nextErrors.doctor = 'Please select an available doctor.';
    if (!selectedDate) nextErrors.date = 'Please select an appointment date.';
    if (!selectedTimeSlot) nextErrors.timeSlot = 'Please select an open time slot.';
    if (!visitType) nextErrors.visitType = 'Please select a visit type.';

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    setConfirmation(null);

    try {
      const payload = {
        doctorId: selectedDoctorId,
        date: selectedDateKey,
        timeSlot: selectedTimeSlot,
        visitType,
      };
      const response = await appointmentService.bookAppointment(payload, token);
      const appointmentNo =
        response?.appointmentNo ??
        response?.appointment?.appointmentNo ??
        response?.data?.appointmentNo ??
        '';

      setConfirmation({
        appointmentNo,
        doctorName: selectedDoctor?.name,
        date: formatDateDDMMYYYY(selectedDate),
        timeSlot: selectedTimeSlot,
      });
      setToast({
        variant: 'success',
        message: `Appointment ${appointmentNo} booked successfully.`,
      });
      // Refresh slot availability so the newly booked slot reflects immediately
      fetchSlotAvailability();
    } catch (err) {
      if (err?.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }
      if (err?.status === 409) {
        setSubmitError(
          'The selected slot has just become unavailable. Slot availability has been refreshed.'
        );
        setSelectedTimeSlot('');
        fetchSlotAvailability();
      } else {
        setSubmitError(
          err?.message || 'Unable to book appointment. Please try again.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h1 className="m-0 text-[18px] font-semibold text-[var(--color-text-primary)]">
            Book Appointment
          </h1>
          <p className="m-0 ui-caption">
            Discover a specialist, check live slot availability, and confirm your consultation.
          </p>
        </div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          variant={toast.variant}
          onDismiss={() => setToast(null)}
        />
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start"
      >
        {/* Left Guided Workspace */}
        <div className="flex flex-col gap-6 min-w-0">
          <BookingDoctorSection
            stepNumber="1"
            doctors={filteredDoctors}
            selectedDoctorId={selectedDoctorId}
            onSelect={handleSelectDoctor}
            loading={doctorsLoading}
            error={doctorsError}
            onRetry={fetchDoctors}
            fieldError={fieldErrors.doctor}
            searchQuery={doctorSearch}
            onSearchChange={setDoctorSearch}
            specialization={selectedSpecialization}
            onSpecializationChange={setSelectedSpecialization}
            specializationOptions={specializationOptions}
          />

          <Divider />

          <section className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <span className="ui-step-badge">2</span>
              <div className="flex flex-col">
                <h2 className="m-0 text-[14px] font-semibold text-[var(--color-text-primary)]">
                  Date & Time Slot
                </h2>
                <span className="ui-caption">
                  Select a date to view live open and occupied slots for the chosen doctor.
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              <BookingDateSection
                selectedDate={selectedDate}
                onDateChange={handleDateChange}
                disablePastDates
                error={fieldErrors.date}
              />

              <BookingTimeSlotSection
                slots={slotItems}
                selectedTime={selectedTimeSlot}
                onTimeChange={handleTimeChange}
                onUnavailableSelect={handleUnavailableSlotClick}
                unavailableFeedback={unavailableFeedback}
                loading={availabilityLoading}
                error={availabilityError}
                onRetry={fetchSlotAvailability}
                statusSummary={slotStatusSummary}
                disabled={submitting}
                fieldError={fieldErrors.timeSlot}
              />
            </div>
          </section>

          <Divider />

          <BookingVisitTypeSection
            stepNumber="3"
            options={VISIT_TYPE_OPTIONS}
            value={visitType}
            onChange={handleVisitTypeChange}
            disabled={submitting}
            error={fieldErrors.visitType}
          />
        </div>

        {/* Right Sticky Summary Rail */}
        <aside className="flex flex-col gap-3 lg:sticky lg:top-0">
          <BookingFeeSummary
            payableFee={payableFee}
            consultationFee={selectedDoctor?.consultationFee}
            doctorName={selectedDoctor?.name}
            specialization={selectedDoctor?.specialization}
            selectedDate={selectedDate}
            selectedTime={selectedTimeSlot}
            visitType={visitType}
            visitTypeLabel={visitTypeLabel}
            supportingText={
              selectedDoctor
                ? visitType === 'video'
                  ? '20% video discount applied'
                  : '100% standard fee'
                : 'Select a doctor to compute fee'
            }
          />

          <BookingActionsSection
            loading={submitting}
            disabled={doctorsLoading || !isReadyToBook}
            error={submitError}
            confirmation={confirmation}
            onViewAppointments={() => navigate('/my-appointments')}
            onReset={handleReset}
          />
        </aside>
      </form>
    </div>
  );
}

export default BookAppointmentPage;
