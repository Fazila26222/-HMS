import { useState } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faCalendarCheck,
  faClock,
  faHourglassHalf,
  faCircleCheck,
  faCircleXmark,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";

import useCollection from "../../hooks/useCollection.js";

import { STATUSES } from "../../utiles/appointmentRules.js";

import { formatDate } from "../Patients/patientUtils.js";

import AppointmentTable from "./components/AppointmentTable.jsx";

import AppointmentForm from "./components/AppointmentForm.jsx";

import {
  Modal,
  DoctorSummary,
  Info,
  inputClass,
} from "./components/shared.jsx";

const PAGE_SIZE = 10;
const NO_FILTERS = { search: "", date: "", doctorId: "", department: "", status: "" };

const CARDS = [
  { status: "", label: "Total", icon: faCalendarCheck, tone: "bg-blue-50 text-blue-500", bar: "bg-blue-500" },
  { status: "Pending", label: "Pending", icon: faHourglassHalf, tone: "bg-amber-50 text-amber-600", bar: "bg-amber-500" },
  { status: "Scheduled", label: "Scheduled", icon: faClock, tone: "bg-blue-50 text-blue-600", bar: "bg-blue-500" },
  { status: "Completed", label: "Completed", icon: faCircleCheck, tone: "bg-green-50 text-green-600", bar: "bg-green-500" },
  { status: "Cancelled", label: "Cancelled", icon: faCircleXmark, tone: "bg-red-50 text-red-600", bar: "bg-red-500" },
];

export default function Appointments() {
  const {
    items: appointments,
    loading,
    error,
    create,
    update,
    remove,
  } = useCollection("appointments");
  // The same records the Patients and Doctors pages use. Appointments store only their IDs.
  const { items: patients, loading: loadingPatients, error: patientsError } = useCollection("patients");
  const { items: doctors, loading: loadingDoctors, error: doctorsError } = useCollection("doctors");

  const [filters, setFilters] = useState(NO_FILTERS);
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null); // null = closed, {} = new, record = edit
  const [viewingId, setViewingId] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const busy = loading || loadingPatients || loadingDoctors;
  const loadError = error || patientsError || doctorsError;

  const rows = appointments.map((a) => ({
    ...a,
    patient: patients.find((p) => p.id === a.patientId),
    doctor: doctors.find((d) => d.id === a.doctorId),
  }));

  const term = filters.search.trim().toLowerCase();
  const filtered = rows
    .filter(
      (r) =>
        (!term ||
          [r.id, r.patientId, r.patient?.fullName, r.doctor?.fullName, r.reason].some((v) =>
            v?.toLowerCase().includes(term)
          )) &&
        (!filters.date || r.date === filters.date) &&
        (!filters.doctorId || r.doctorId === filters.doctorId) &&
        (!filters.department || r.doctor?.department === filters.department) &&
        (!filters.status || r.status === filters.status)
    )
    .sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`)); // newest first

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const departments = [...new Set(doctors.map((d) => d.department).filter(Boolean))].sort();
  const viewing = rows.find((r) => r.id === viewingId);

  const setFilter = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
    setPage(1);
  };

  const handleSave = async (data) => {
    if (editing.id) await update(editing.id, data);
    else await create(data);
    setEditing(null);
  };

  const changeStatus = async (row, status) => {
    try {
      await update(row.id, { status });
    } catch {
      /* the red banner shows why it was refused */
    }
  };

  const confirmDelete = async () => {
    try {
      await remove(deleting.id);
    } catch {
      /* the red banner shows the message */
    }
    setDeleting(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Appointments</h1>
          <p className="text-gray-500">Book and manage patient appointments at NEWLIFE Hospital.</p>
        </div>
        <button type="button" onClick={() => setEditing({})} disabled={busy}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 shadow-sm cursor-pointer disabled:opacity-60">
          <FontAwesomeIcon icon={faPlus} />
          Add Appointment
        </button>
      </div>

      {loadError && (
        <p role="alert" className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3">
          {loadError}
        </p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        {CARDS.map((card) => {
          const count = card.status ? appointments.filter((a) => a.status === card.status).length : appointments.length;
          const percent = appointments.length ? Math.round((count / appointments.length) * 100) : 0;
          return (
            <button key={card.label} type="button" onClick={() => setFilter("status", card.status)}
              aria-pressed={filters.status === card.status}
              className={`text-left bg-white border rounded-lg shadow-sm p-4 cursor-pointer ${
                filters.status === card.status ? "border-blue-500 ring-1 ring-blue-500" : "border-gray-200"
              }`}>
              <span className="flex items-center gap-3">
                <span className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg ${card.tone}`}>
                  <FontAwesomeIcon icon={card.icon} />
                </span>
                <span>
                  <span className="block text-2xl font-bold text-gray-800">{count}</span>
                  <span className="block text-sm text-gray-500">{card.label}</span>
                </span>
              </span>
              <span className="mt-3 block h-1.5 rounded-full bg-gray-100">
                <span className={`block h-full rounded-full ${card.bar}`} style={{ width: `${percent}%` }} />
              </span>
            </button>
          );
        })}
      </div>

      <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-3">
          <div className="relative sm:col-span-2">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="search" value={filters.search} onChange={(e) => setFilter("search", e.target.value)}
              placeholder="Search name, ID or reason" aria-label="Search appointments"
              className={`${inputClass} pl-9`} />
          </div>
          <input type="date" value={filters.date} onChange={(e) => setFilter("date", e.target.value)}
            aria-label="Filter by date" className={inputClass} />
          <select value={filters.doctorId} onChange={(e) => setFilter("doctorId", e.target.value)}
            aria-label="Filter by doctor" className={inputClass}>
            <option value="">All doctors</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>{d.fullName}</option>
            ))}
          </select>
          <select value={filters.department} onChange={(e) => setFilter("department", e.target.value)}
            aria-label="Filter by department" className={inputClass}>
            <option value="">All departments</option>
            {departments.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
          <select value={filters.status} onChange={(e) => setFilter("status", e.target.value)}
            aria-label="Filter by status" className={inputClass}>
            <option value="">All statuses</option>
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        {Object.values(filters).some(Boolean) && (
          <button type="button" onClick={() => { setFilters(NO_FILTERS); setPage(1); }}
            className="text-sm text-blue-500 hover:underline cursor-pointer">
            Clear filters
          </button>
        )}

        {busy ? (
          <p className="text-gray-500">Loading appointments...</p>
        ) : (
          <AppointmentTable rows={pageRows} onView={(r) => setViewingId(r.id)}
            onEdit={(r) => setEditing(appointments.find((a) => a.id === r.id))}
            onDelete={setDeleting} onStatusChange={changeStatus} />
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-gray-500">
          <p>
            Records: {filtered.length ? (safePage - 1) * PAGE_SIZE + 1 : 0} to{" "}
            {Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length}
          </p>
          <div className="flex items-center gap-2">
            <button type="button" disabled={safePage === 1} onClick={() => setPage(safePage - 1)}
              className="px-3 py-1.5 rounded-lg border border-blue-500 text-blue-500 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
              Previous
            </button>
            <span>Page {safePage} of {totalPages}</span>
            <button type="button" disabled={safePage === totalPages} onClick={() => setPage(safePage + 1)}
              className="px-3 py-1.5 rounded-lg border border-blue-500 text-blue-500 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
              Next
            </button>
          </div>
        </div>
      </div>

      {editing && (
        <AppointmentForm appointment={editing.id ? editing : null} appointments={appointments}
          patients={patients} doctors={doctors} onSave={handleSave} onCancel={() => setEditing(null)} />
      )}

      {viewing && (
        <Modal title={`Appointment ${viewing.id}`} onClose={() => setViewingId(null)}>
          <div className="overflow-y-auto p-6 space-y-4">
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <Info label="Patient" value={viewing.patient?.fullName ?? "Patient no longer available"} />
              <Info label="Patient ID" value={viewing.patientId} />
              <Info label="Patient Phone" value={viewing.patient?.phone} />
              <Info label="Date" value={formatDate(viewing.date)} />
              <Info label="Time" value={viewing.time} />
              <Info label="Status" value={viewing.status} />
            </dl>
            <dl>
              <Info label="Reason for Visit" value={viewing.reason} />
            </dl>
            {viewing.doctor ? (
              <DoctorSummary doctor={viewing.doctor} />
            ) : (
              <p className="text-sm text-gray-500">Doctor no longer available.</p>
            )}
          </div>
        </Modal>
      )}

      {deleting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div role="dialog" aria-modal="true" aria-label="Delete appointment"
            className="w-full max-w-md bg-white rounded-lg shadow-xl p-6">
            <h2 className="text-lg font-bold text-gray-800">Delete Appointment</h2>
            <p className="mt-1 text-gray-600">
              Delete {deleting.id} for {deleting.patient?.fullName ?? deleting.patientId} on{" "}
              {formatDate(deleting.date)} at {deleting.time}? This cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setDeleting(null)}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 cursor-pointer">
                Cancel
              </button>
              <button type="button" onClick={confirmDelete}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white cursor-pointer">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
