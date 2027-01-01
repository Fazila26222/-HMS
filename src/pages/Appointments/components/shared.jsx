import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

export const inputClass =
  "w-full px-3 py-2 border border-gray-300 rounded-lg outline-none bg-white text-gray-700 " +
  "focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:text-gray-400";

export const STATUS_STYLES = {
  Pending: "bg-amber-100 text-amber-700",
  Scheduled: "bg-blue-100 text-blue-700",
  Completed: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

export function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div role="dialog" aria-modal="true" aria-label={title}
        className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-white rounded-lg shadow-xl">
        <div className="flex items-center justify-between bg-blue-500 rounded-t-lg px-6 py-4">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close"
            className="text-white hover:text-blue-100 text-xl cursor-pointer">
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Info({ label, value }) {
  return (
    <div>
      <dt className="text-xs text-gray-500">{label}</dt>
      <dd className="text-sm text-gray-800 break-words">{value || "—"}</dd>
    </div>
  );
}

export function DoctorSummary({ doctor }) {
  if (!doctor) return null;
  const hasFee = doctor.consultationFee !== undefined && doctor.consultationFee !== "";
  return (
    <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4">
      <Info label="Doctor" value={doctor.fullName} />
      <Info label="Specialization" value={doctor.specialization} />
      <Info label="Department" value={doctor.department} />
      {/* Same currency sign as the doctor profile */}
      <Info label="Consultation Fee" value={hasFee ? `$${doctor.consultationFee}` : ""} />
      <Info label="Working Days" value={(doctor.workingDays ?? []).join(", ")} />
      <Info label="Working Hours" value={`${doctor.startTime} - ${doctor.endTime}`} />
      <Info label="Doctor Status" value={doctor.status} />
    </dl>
  );
}
