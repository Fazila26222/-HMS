// Booking rules used by BOTH the Appointments page and the API server, so they always agree.
// Keep this file free of imports: Node and the browser both load it.
export const SLOT_MINUTES = 30;
export const STATUSES = ["Pending", "Scheduled", "Completed", "Cancelled"];

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const pad = (n) => String(n).padStart(2, "0");

export const toMinutes = (time) => {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time ?? "");
  return match ? Number(match[1]) * 60 + Number(match[2]) : NaN;
};
export const toTime = (minutes) => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;

// Today's date in the computer's own time zone, as YYYY-MM-DD.
export const todayString = (now = new Date()) =>
  `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

export const dayName = (date) => {
  const [y, m, d] = String(date).split("-").map(Number);
  const value = new Date(y, m - 1, d);
  const real = value.getFullYear() === y && value.getMonth() === m - 1 && value.getDate() === d;
  return real ? DAY_NAMES[value.getDay()] : "";
};

export const isPast = (date, time, now = new Date()) => {
  const today = todayString(now);
  if (date !== today) return date < today;
  return toMinutes(time) <= now.getHours() * 60 + now.getMinutes();
};

const overlaps = (a, b) => Math.abs(toMinutes(a) - toMinutes(b)) < SLOT_MINUTES;

// The doctor or patient must not already have a non-cancelled appointment at that time.
const clash = (appointments, next, key) =>
  appointments.find(
    (a) =>
      a.id !== next.id &&
      a.status !== "Cancelled" &&
      a[key] === next[key] &&
      a.date === next.date &&
      overlaps(a.time, next.time)
  );

export const dayError = (doctor, date) => {
  const day = dayName(date);
  if (!day) return "Choose a valid date.";
  if (!(doctor.workingDays ?? []).includes(day)) return `${doctor.fullName} does not work on ${day}.`;
  return "";
};

// Start times this doctor still has free on this date.
export function freeSlots({ doctor, date, patientId, appointments, ignoreId }) {
  if (!doctor || doctor.status !== "Active" || !date || dayError(doctor, date)) return [];
  const slots = [];
  const end = toMinutes(doctor.endTime);
  for (let m = toMinutes(doctor.startTime); m + SLOT_MINUTES <= end; m += SLOT_MINUTES) {
    const next = { id: ignoreId, doctorId: doctor.id, patientId, date, time: toTime(m) };
    if (isPast(date, next.time)) continue;
    if (clash(appointments, next, "doctorId")) continue;
    if (patientId && clash(appointments, next, "patientId")) continue;
    slots.push(next.time);
  }
  return slots;
}

// Returns "" when the appointment may be saved, otherwise the reason it may not.
// `previous` is the saved version when editing.
export function appointmentError(next, { previous, appointments, doctors, patients }) {
  if (!STATUSES.includes(next.status)) return "Choose a valid status.";
  if (!String(next.reason ?? "").trim()) return "Enter the reason for the visit.";

  // Changing only the status or reason must still work for old appointments, for example
  // marking one Completed after its doctor became Inactive. The schedule is checked when
  // the booking itself changes, or when a cancelled appointment is made active again.
  const rebooking =
    !previous ||
    ["patientId", "doctorId", "date", "time"].some((key) => next[key] !== previous[key]) ||
    (previous.status === "Cancelled" && next.status !== "Cancelled");
  if (!rebooking) return "";

    const patient = patients.find((p) => p.id === next.patientId);
  if (!patient) return "Choose a patient.";
  if (patient.status === "Inactive") return `${patient.fullName} is inactive and cannot take appointments.`;
  const doctor = doctors.find((d) => d.id === next.doctorId);
  if (!doctor) return "Choose a doctor.";
  if (doctor.status !== "Active") return `${doctor.fullName} is inactive and cannot take appointments.`;

  const wrongDay = dayError(doctor, next.date);
  if (wrongDay) return wrongDay;

  const start = toMinutes(next.time);
  if (Number.isNaN(start)) return "Choose a time.";
  if (start < toMinutes(doctor.startTime) || start + SLOT_MINUTES > toMinutes(doctor.endTime))
    return `${doctor.fullName} works from ${doctor.startTime} to ${doctor.endTime}.`;

  if (next.status === "Cancelled") return "";
  if (next.status !== "Completed" && isPast(next.date, next.time))
    return "That date and time has already passed.";
  if (clash(appointments, next, "doctorId")) return `${doctor.fullName} is already booked at that time.`;
  if (clash(appointments, next, "patientId")) return "This patient already has an appointment at that time.";
  return "";
}
