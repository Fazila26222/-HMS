import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faPen, faTrash } from "@fortawesome/free-solid-svg-icons";
import { STATUS_STYLES } from "./shared.jsx";
import { STATUSES } from "../../../utiles/appointmentRules.js";
import { formatDate } from "../../Patients/patientUtils.js";

const COLUMNS = [
  ["ID", "w-[8%]"],
  ["Patient", "w-[15%]"],
  ["Doctor", "w-[14%]"],
  ["Department", "w-[12%]"],
  ["Date", "w-[11%]"],
  ["Time", "w-[6%]"],
  ["Reason", "w-[10%]"],
  ["Status", "w-[12%]"],
  ["Actions", "w-[12%]"],
];

const initials = (name = "") =>
  name.replace(/^Dr\.?\s+/i, "").split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase();

function Action({ icon, label, tone, onClick }) {
  return (
    <button type="button" title={label} aria-label={label} onClick={onClick}
      className={`w-7 h-7 shrink-0 rounded-lg flex items-center justify-center cursor-pointer ${tone}`}>
      <FontAwesomeIcon icon={icon} />
    </button>
  );
}

export default function AppointmentTable({ rows, onView, onEdit, onDelete, onStatusChange }) {
  if (rows.length === 0) {
    return <p className="p-8 text-center text-gray-500">No appointments to show.</p>;
  }

  const actions = (row) => (
    <div className="flex gap-0.5">
      <Action icon={faEye} label="View appointment" tone="bg-blue-50 text-blue-500 hover:bg-blue-100" onClick={() => onView(row)} />
      <Action icon={faPen} label="Edit appointment" tone="bg-green-50 text-green-600 hover:bg-green-100" onClick={() => onEdit(row)} />
      <Action icon={faTrash} label="Delete appointment" tone="bg-red-50 text-red-600 hover:bg-red-100" onClick={() => onDelete(row)} />
    </div>
  );

  const status = (row) => (
    <select value={row.status} onChange={(e) => onStatusChange(row, e.target.value)}
      aria-label={`Status of ${row.id}`}
      className={`max-w-full rounded-full px-2 py-1 text-xs font-semibold cursor-pointer ${STATUS_STYLES[row.status] ?? "bg-gray-100"}`}>
      {STATUSES.map((s) => (
        <option key={s} value={s} className="bg-white text-gray-800">{s}</option>
      ))}
    </select>
  );

  const patient = (row) => (
    <div className="flex items-center gap-2 min-w-0">
      <span className="hidden @6xl:flex w-8 h-8 shrink-0 rounded-full bg-blue-100 text-blue-700 text-xs font-bold items-center justify-center">
        {initials(row.patient?.fullName) || "?"}
      </span>
      <span className="min-w-0 break-words">
        <span className="block font-medium text-gray-800">{row.patient?.fullName ?? "Patient no longer available"}</span>
        <span className="block text-xs text-gray-500">{row.patientId}</span>
      </span>
    </div>
  );

  const doctorName = (row) => row.doctor?.fullName ?? "Doctor no longer available";

  // A table when there is room, cards on narrow screens. No sideways scrolling.
  return (
    <div className="@container">
      <div className="hidden @4xl:block rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full table-fixed text-sm text-left">
          <thead className="bg-blue-700 text-white">
            <tr>
              {COLUMNS.map(([label, width]) => (
                <th key={label} className={`${width} px-2 py-3 font-semibold`}>{label}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-gray-700">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                <td className="px-2 py-3">{row.id}</td>
                <td className="px-2 py-3">{patient(row)}</td>
                <td className="px-2 py-3 break-words">{doctorName(row)}</td>
                <td className="px-2 py-3 break-words">{row.doctor?.department ?? "—"}</td>
                <td className="px-2 py-3">{formatDate(row.date)}</td>
                <td className="px-2 py-3">{row.time}</td>
                <td className="px-2 py-3 truncate" title={row.reason}>{row.reason}</td>
                <td className="px-2 py-3">{status(row)}</td>
                <td className="px-1 py-3">{actions(row)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="grid gap-3 @xl:grid-cols-2 @4xl:hidden">
        {rows.map((row) => (
          <li key={row.id} className="rounded-lg border border-gray-200 bg-white p-4 text-sm text-gray-700 space-y-2">
            <div className="flex items-start justify-between gap-2">
              {patient(row)}
              {status(row)}
            </div>
            <p>{doctorName(row)} ({row.doctor?.department ?? "—"})</p>
            <p>{formatDate(row.date)} at {row.time}</p>
            <p className="break-words text-gray-500">{row.reason}</p>
            <div className="flex items-center justify-between border-t border-gray-100 pt-2">
              <span className="text-xs text-gray-500">{row.id}</span>
              {actions(row)}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
