import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faUser,
  faAddressBook,
  faStethoscope,
  faBriefcase,
  faFloppyDisk,
} from "@fortawesome/free-solid-svg-icons";
import PhotoUpload from "../../../components/PhotoUpload.jsx";

const inputClass =
  "w-full px-3 py-2 border border-gray-300 rounded-lg outline-none bg-white text-gray-700 " +
  "focus:ring-2 focus:ring-blue-500 focus:border-transparent";

const DAYS = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const EMPLOYMENT_TYPES = ["Full-time", "Part-time", "Visiting", "Contract"];

const emptyForm = {
  photo: "",
  fullName: "",
  gender: "Male",
  dateOfBirth: "",
  bloodGroup: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  specialization: "",
  department: "",
  qualification: "",
  experience: "",
  licenseNumber: "",
  consultationFee: "",
  joiningDate: "",
  employmentType: "Full-time",
  workingDays: [],
  startTime: "09:00",
  endTime: "17:00",
  status: "Active",
};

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

// `onSave` saves to the server and throws if that fails.
export default function DoctorForm({ doctor, departments, onSave, onCancel }) {
  const isEdit = Boolean(doctor);
  const [form, setForm] = useState(doctor ? { ...emptyForm, ...doctor } : emptyForm);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false); // picture is being processed
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const toggleDay = (day) => {
    setForm((prev) => ({
      ...prev,
      workingDays: prev.workingDays.includes(day)
        ? prev.workingDays.filter((d) => d !== day)
        : [...prev.workingDays, day],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.workingDays.length === 0) {
      setError("Please select at least one working day.");
      return;
    }
    setError("");
    setSaving(true);
    setSubmitError("");
    try {
      await onSave({
        ...form,
        fullName: form.fullName.trim(),
        specialization: form.specialization.trim(),
        experience: Number(form.experience),
        consultationFee: Number(form.consultationFee),
      });
    } catch (err) {
      setSubmitError(err.message || "Could not save the doctor.");
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-white rounded-lg shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-blue-500 rounded-t-lg px-6 py-4">
          <h2 className="text-xl font-bold text-white">
            {isEdit ? "Edit Doctor" : "Add Doctor"}
          </h2>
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
            {/* Profile picture */}
            <PhotoUpload
              value={form.photo}
              onChange={(photo) => setForm((prev) => ({ ...prev, photo }))}
              onBusyChange={setBusy}
              name={form.fullName}
              variant="doctor"
            />

            {/* Personal */}
            <Section icon={faUser} title="Personal Information">
              <Field label="Full Name" required className="md:col-span-2">
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                  placeholder="Dr. John Doe"
                  className={inputClass}
                />
              </Field>
              <Field label="Gender" required>
                <select
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </Field>
              <Field label="Date of Birth" required>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={form.dateOfBirth}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </Field>
              <Field label="Blood Group">
                <select
                  name="bloodGroup"
                  value={form.bloodGroup}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select blood group</option>
                  {BLOOD_GROUPS.map((bg) => (
                    <option key={bg}>{bg}</option>
                  ))}
                </select>
              </Field>
            </Section>

            {/* Contact */}
            <Section icon={faAddressBook} title="Contact Information">
              <Field label="Phone" required>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  placeholder="+880 1XXX XXXXXX"
                  className={inputClass}
                />
              </Field>
              <Field label="Email" required>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="doctor@newlife.com"
                  className={inputClass}
                />
              </Field>
              <Field label="Address" className="md:col-span-2">
                <input
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Street address"
                  className={inputClass}
                />
              </Field>
              <Field label="City">
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className={inputClass}
                />
              </Field>
            </Section>

            {/* Professional */}
            <Section icon={faStethoscope} title="Professional Information">
              <Field label="Specialization" required>
                <input
                  name="specialization"
                  value={form.specialization}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Cardiologist"
                  className={inputClass}
                />
              </Field>
              <Field label="Department" required>
                <select
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="">Select department</option>
                  {departments.map((dep) => (
                    <option key={dep}>{dep}</option>
                  ))}
                </select>
              </Field>
              <Field label="Qualification" required>
                <input
                  name="qualification"
                  value={form.qualification}
                  onChange={handleChange}
                  required
                  placeholder="e.g. MBBS, MD"
                  className={inputClass}
                />
              </Field>
              <Field label="Experience (years)" required>
                <input
                  type="number"
                  min="0"
                  name="experience"
                  value={form.experience}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </Field>
              <Field label="License Number">
                <input
                  name="licenseNumber"
                  value={form.licenseNumber}
                  onChange={handleChange}
                  className={inputClass}
                />
              </Field>
              <Field label="Consultation Fee" required>
                <input
                  type="number"
                  min="0"
                  name="consultationFee"
                  value={form.consultationFee}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </Field>
            </Section>

            {/* Employment */}
            <Section icon={faBriefcase} title="Employment Information">
              <Field label="Joining Date" required>
                <input
                  type="date"
                  name="joiningDate"
                  value={form.joiningDate}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </Field>
              <Field label="Employment Type">
                <select
                  name="employmentType"
                  value={form.employmentType}
                  onChange={handleChange}
                  className={inputClass}
                >
                  {EMPLOYMENT_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>
              <Field label="Start Time">
                <input
                  type="time"
                  name="startTime"
                  value={form.startTime}
                  onChange={handleChange}
                  className={inputClass}
                />
              </Field>
              <Field label="End Time">
                <input
                  type="time"
                  name="endTime"
                  value={form.endTime}
                  onChange={handleChange}
                  className={inputClass}
                />
              </Field>
              <div className="md:col-span-2">
                <span className="block text-sm font-medium text-gray-700 mb-2">
                  Working Days <span className="text-red-500">*</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {DAYS.map((day) => {
                    const selected = form.workingDays.includes(day);
                    return (
                      <button
                        type="button"
                        key={day}
                        aria-pressed={selected}
                        onClick={() => toggleDay(day)}
                        className={`px-3 py-1.5 rounded-lg border text-sm cursor-pointer ${
                          selected
                            ? "bg-blue-500 border-blue-500 text-white"
                            : "bg-white border-gray-300 text-gray-600 hover:bg-gray-100 hover:text-blue-400"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
                {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
              </div>
              <Field label="Status">
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className={inputClass}
                >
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

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t border-gray-200 bg-gray-50 rounded-b-lg px-6 py-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy || saving}
              className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <FontAwesomeIcon icon={faFloppyDisk} />
              {saving ? "Saving..." : isEdit ? "Update Doctor" : "Save Doctor"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}