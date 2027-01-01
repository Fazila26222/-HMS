import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faUser,
  faAddressBook,
  faHeartPulse,
  faClipboardList,
  faFloppyDisk,
} from "@fortawesome/free-solid-svg-icons";

const inputClass =
  "w-full px-3 py-2 border border-gray-300 rounded-lg outline-none bg-white text-gray-700 " +
  "focus:ring-2 focus:ring-blue-500 focus:border-transparent";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const today = () => new Date().toISOString().slice(0, 10);

const emptyForm = () => ({
  fullName: "",
  gender: "Male",
  dateOfBirth: "",
  age: "",
  bloodGroup: "",
  phone: "",
  address: "",
  emergencyName: "",
  emergencyPhone: "",
  doctorId: "",
  allergies: "",
  medicalHistory: "",
  registrationDate: today(),
  status: "Active",
});

function Section({ icon, title, children }) {
  return (
    <section>
      <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2 mb-4">
        <FontAwesomeIcon icon={icon} className="text-blue-500" />
        {title}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
    </section>
  );
}

function Field({ label, required, className = "", children }) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </span>
      {children}
    </label>
  );
}

// `doctors` is the list from the Doctors page, so names always match.
// `onSave` saves to the server and throws if that fails.
export default function PatientForm({ patient, doctors = [], onSave, onCancel }) {
  const isEdit = Boolean(patient);
  const [form, setForm] = useState(patient ? { ...emptyForm(), ...patient } : emptyForm());
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.dateOfBirth && form.age === "") {
      setSubmitError("Please enter the Date of Birth, or the Age if the date is not known.");
      return;
    }
    setSaving(true);
    setSubmitError("");
    const payload = {
      ...form,
      fullName: form.fullName.trim(),
      phone: (form.phone ?? "").trim(),
      // The date of birth wins when both are given; otherwise the age is kept as entered.
      age: form.dateOfBirth ? "" : Number(form.age),
    };
    try {
      await onSave(payload);
    } catch (err) {
      setSubmitError(err.message || "Could not save the patient.");
      setSaving(false);
    }
  };

  const doctorMissing = form.doctorId && !doctors.some((d) => d.id === form.doctorId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-3xl max-h-[90vh] flex flex-col bg-white rounded-lg shadow-xl">
        <div className="flex items-center justify-between bg-blue-500 rounded-t-lg px-6 py-4">
          <h2 className="text-xl font-bold text-white">{isEdit ? "Edit Patient" : "Add Patient"}</h2>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close"
            className="text-white hover:text-blue-100 text-xl cursor-pointer"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col min-h-0">
          <div className="overflow-y-auto p-6 space-y-8">
            <Section icon={faUser} title="Personal Information">
              <Field label="Full Name" required className="md:col-span-2">
                <input name="fullName" value={form.fullName} onChange={handleChange} required
                  placeholder="e.g. Ahmad Wali" className={inputClass} />
              </Field>
              <Field label="Gender" required>
                <select name="gender" value={form.gender} onChange={handleChange} className={inputClass}>
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </Field>
              <Field label="Blood Group">
                <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange} className={inputClass}>
                  <option value="">Select blood group</option>
                  {BLOOD_GROUPS.map((bg) => (
                    <option key={bg}>{bg}</option>
                  ))}
                </select>
              </Field>
              <Field label="Date of Birth">
                <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange}
                  max={today()} className={inputClass} />
              </Field>
              <Field label="Age (years)">
                <input type="number" min="0" max="130" name="age" value={form.age} onChange={handleChange}
                  disabled={Boolean(form.dateOfBirth)} placeholder="Only if the date of birth is unknown"
                  className={`${inputClass} disabled:bg-gray-100 disabled:text-gray-400`} />
              </Field>
              <p className="md:col-span-2 -mt-2 text-xs text-gray-500">
                Enter the date of birth, or just the age if the date is not known.
              </p>
            </Section>

            <Section icon={faAddressBook} title="Contact Information">
              <Field label="Phone Number">
                <input type="tel" name="phone" value={form.phone ?? ""} onChange={handleChange}
                  placeholder="+93 7XX XXX XXX" className={inputClass} />
              </Field>
              <Field label="Address">
                <input name="address" value={form.address ?? ""} onChange={handleChange}
                  placeholder="District, City" className={inputClass} />
              </Field>
              <Field label="Emergency Contact Name">
                <input name="emergencyName" value={form.emergencyName ?? ""} onChange={handleChange}
                  placeholder="Name (Relation)" className={inputClass} />
              </Field>
              <Field label="Emergency Contact Phone">
                <input type="tel" name="emergencyPhone" value={form.emergencyPhone ?? ""} onChange={handleChange}
                  className={inputClass} />
              </Field>
            </Section>

            <Section icon={faHeartPulse} title="Medical Information">
              <Field label="Assigned Doctor">
                <select name="doctorId" value={form.doctorId ?? ""} onChange={handleChange} className={inputClass}>
                  <option value="">Not assigned</option>
                  {doctorMissing && <option value={form.doctorId}>Doctor no longer available</option>}
                  {doctors.map((d) => {
                    const inactive = d.status !== "Active";
                    return (
                      <option key={d.id} value={d.id} disabled={inactive && d.id !== form.doctorId}>
                        {d.fullName} - {d.specialization}
                        {inactive ? " (Inactive)" : ""}
                      </option>
                    );
                  })}
                </select>
                {doctors.length === 0 && (
                  <span className="block text-xs text-gray-500 mt-1">
                    No doctors found. Add doctors on the Doctors page first.
                  </span>
                )}
              </Field>
              <Field label="Known Allergies">
                <input name="allergies" value={form.allergies ?? ""} onChange={handleChange}
                  placeholder="e.g. Penicillin, or None" className={inputClass} />
              </Field>
              <Field label="Medical History" className="md:col-span-2">
                <textarea name="medicalHistory" value={form.medicalHistory ?? ""} onChange={handleChange}
                  rows={3} placeholder="Past illnesses, surgeries, long-term conditions..."
                  className={inputClass} />
              </Field>
            </Section>

            <Section icon={faClipboardList} title="Registration">
              <Field label="Registration Date">
                <input type="date" name="registrationDate" value={form.registrationDate ?? ""}
                  onChange={handleChange} max={today()} className={inputClass} />
              </Field>
              <Field label="Status">
                <select name="status" value={form.status} onChange={handleChange} className={inputClass}>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </Field>
            </Section>

            {submitError && (
              <p className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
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
              {saving ? "Saving..." : isEdit ? "Update Patient" : "Save Patient"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}