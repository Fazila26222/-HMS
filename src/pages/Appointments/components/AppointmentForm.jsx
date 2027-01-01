import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFloppyDisk } from "@fortawesome/free-solid-svg-icons";
import { Modal, DoctorSummary, inputClass } from "./shared.jsx";
import {
  STATUSES,
  appointmentError,
  dayError,
  freeSlots,
  todayString,
} from "../../../utiles/appointmentRules.js";

function Field({ label, className = "", children }) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        <span className="text-red-500"> *</span>
      </span>
      {children}
    </label>
  );
}

export default function AppointmentForm({ appointment, appointments, patients, doctors, onSave, onCancel }) {
  const isEdit = Boolean(appointment);
  const [form, setForm] = useState(
    appointment ?? { patientId: "", doctorId: "", date: "", time: "", reason: "", status: "Scheduled" }
  );
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const doctor = doctors.find((d) => d.id === form.doctorId);
  const slots = freeSlots({
    doctor,
    date: form.date,
    patientId: form.patientId,
    appointments,
    ignoreId: appointment?.id,
  });

  // When editing, the saved time stays selectable while the doctor and date are unchanged.
  const sameSlot = isEdit && form.doctorId === appointment.doctorId && form.date === appointment.date;
  if (sameSlot && !slots.includes(appointment.time)) slots.unshift(appointment.time);
  slots.sort();
  const time = slots.includes(form.time) ? form.time : "";

  let timeHint = "";
  if (doctor && form.date) {
    timeHint = dayError(doctor, form.date);
    if (!timeHint && slots.length === 0) timeHint = "No free times on this date.";
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSubmitError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, time, reason: form.reason.trim() };
    const message = appointmentError(payload, { previous: appointment, appointments, patients, doctors });
    if (message) {
      setSubmitError(message);
      return;
    }
    setSaving(true);
    try {
      await onSave(payload);
    } catch (err) {
      setSubmitError(err.message || "Could not save the appointment.");
      setSaving(false);
    }
  };

  const statuses = isEdit ? STATUSES : ["Scheduled", "Pending","Completed", "Cancelled"];

  return (
    <Modal title={isEdit ? "Edit Appointment" : "Add Appointment"} onClose={onCancel}>
      <form onSubmit={handleSubmit} className="flex flex-col min-h-0">
        <div className="overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-4 content-start">
          <Field label="Patient">
            <select name="patientId" value={form.patientId} onChange={handleChange} required className={inputClass}>
              <option value="">Select patient</option>
              {form.patientId && !patients.some((p) => p.id === form.patientId) && (
                <option value={form.patientId}>Patient no longer available</option>
              )}
                           {patients.map((p) => (
                <option
                  key={p.id}
                  value={p.id}
                  disabled={p.status === "Inactive" && p.id !== appointment?.patientId}
                >
                  {p.fullName} ({p.id}){p.status === "Inactive" ? " (Inactive)" : ""}
                </option>
              ))}
            </select>
            {patients.length === 0 && (
              <span className="block text-xs text-gray-500 mt-1">Add a patient on the Patients page first.</span>
            )}
          </Field>

          <Field label="Doctor">
            <select name="doctorId" value={form.doctorId} onChange={handleChange} required className={inputClass}>
              <option value="">Select doctor</option>
              {form.doctorId && !doctor && <option value={form.doctorId}>Doctor no longer available</option>}
              {doctors.map((d) => (
                <option key={d.id} value={d.id} disabled={d.status !== "Active" && d.id !== appointment?.doctorId}>
                  {d.fullName} - {d.specialization}
                  {d.status !== "Active" ? " (Inactive)" : ""}
                </option>
              ))}
            </select>
          </Field>

          {doctor && (
            <div className="md:col-span-2">
              <DoctorSummary doctor={doctor} />
            </div>
          )}

          <Field label="Date">
            <input type="date" name="date" value={form.date} onChange={handleChange} required
              min={isEdit && form.date === appointment.date ? undefined : todayString()}
              className={inputClass} />
          </Field>

          <Field label="Time (30 minutes)">
            <select name="time" value={time} onChange={handleChange} required
              disabled={slots.length === 0} className={inputClass}>
              <option value="">{doctor && form.date ? "Select time" : "Choose doctor and date first"}</option>
              {slots.map((slot) => (
                <option key={slot}>{slot}</option>
              ))}
            </select>
            {timeHint && <span className="block text-xs text-red-600 mt-1">{timeHint}</span>}
          </Field>

          <Field label="Reason for Visit" className="md:col-span-2">
            <textarea name="reason" value={form.reason} onChange={handleChange} required rows={3}
              className={inputClass} />
          </Field>

          <Field label="Status">
            <select name="status" value={form.status} onChange={handleChange} className={inputClass}>
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>

          {submitError && (
            <p role="alert" className="md:col-span-2 bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
              {submitError}
            </p>
          )}
        </div>

        <div className="flex justify-end gap-3 border-t border-gray-200 bg-gray-50 rounded-b-lg px-6 py-4">
          <button type="button" onClick={onCancel}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 cursor-pointer">
            Cancel
          </button>
          <button type="submit" disabled={saving}
            className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-2 cursor-pointer disabled:opacity-60">
            <FontAwesomeIcon icon={faFloppyDisk} />
            {saving ? "Saving..." : isEdit ? "Update Appointment" : "Save Appointment"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
