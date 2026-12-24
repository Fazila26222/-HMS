import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faUserDoctor,
  faUserCheck,
  faUserXmark,
  faBuilding,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import DoctorFilters from "./Components/DoctorFilters.jsx";
import DoctorTable from "./Components/DoctorTable.jsx";
import DoctorForm from "./Components/DoctorForm.jsx";
import DoctorInfoCard from "./Components/DoctorInfoCard.jsx";
import usePersistentState, { STORAGE_KEYS } from "../../hooks/usePersistentState.js";

const DEPARTMENTS = [
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Orthopedics",
  "Dermatology",
  "Gynecology",
  "General Medicine",
  "Emergency",
];

export const initialDoctors = [
  {
    id: "DOC-001",
    fullName: "Dr. Fazela Ahmadi",
    gender: "Female",
    dateOfBirth: "1984-03-12",
    bloodGroup: "A+",
    phone: "+93 700 123 451",
    email: "fazela.ahmadi@newlife.com",
    address: "Shahr-e-Naw",
    city: "Kabul",
    specialization: "Cardiologist",
    department: "Cardiology",
    qualification: "MD, Cardiology",
    experience: 14,
    licenseNumber: "AF-MED-10234",
    consultationFee: 1500,
    joiningDate: "2015-06-01",
    employmentType: "Full-time",
    workingDays: ["Sun", "Mon", "Tue", "Wed", "Thu"],
    startTime: "09:00",
    endTime: "16:00",
    status: "Active",
  },
  {
    id: "DOC-002",
    fullName: "Dr. Sharara Naderi",
    gender: "Female",
    dateOfBirth: "1988-07-22",
    bloodGroup: "O+",
    phone: "+93 700 123 452",
    email: "sharara.naderi@newlife.com",
    address: "Karte Seh",
    city: "Kabul",
    specialization: "Pediatrician",
    department: "Pediatrics",
    qualification: "MD, Pediatrics",
    experience: 9,
    licenseNumber: "AF-MED-10235",
    consultationFee: 1200,
    joiningDate: "2018-09-10",
    employmentType: "Full-time",
    workingDays: ["Sat", "Sun", "Mon", "Wed"],
    startTime: "08:00",
    endTime: "14:00",
    status: "Active",
  },
  {
    id: "DOC-003",
    fullName: "Dr. Hajar Ali Zada",
    gender: "Female",
    dateOfBirth: "1998-04-15",
    bloodGroup: "B+",
    phone: "+93 700 123 453",
    email: "hajar.alizada@newlife.com",
    address: "Dasht-e-Barchi",
    city: "Kabul",
    specialization: "General Physician",
    department: "General Medicine",
    qualification: "MD, General Medicine",
    experience: 3,
    licenseNumber: "AF-MED-10236",
    consultationFee: 800,
    joiningDate: "2023-08-01",
    employmentType: "Full-time",
    workingDays: ["Sat", "Sun", "Mon", "Tue", "Wed"],
    startTime: "09:00",
    endTime: "15:00",
    status: "Active",
  },
  {
    id: "DOC-004",
    fullName: "Dr. Habiba Najafi",
    gender: "Female",
    dateOfBirth: "1985-06-18",
    bloodGroup: "AB+",
    phone: "+93 700 123 454",
    email: "habiba.najafi@newlife.com",
    address: "Macroyan",
    city: "Kabul",
    specialization: "Neurologist",
    department: "Neurology",
    qualification: "MD, Neurology",
    experience: 13,
    licenseNumber: "AF-MED-10237",
    consultationFee: 1600,
    joiningDate: "2016-04-15",
    employmentType: "Full-time",
    workingDays: ["Sun", "Tue", "Thu"],
    startTime: "10:00",
    endTime: "17:00",
    status: "Active",
  },
  {
    id: "DOC-005",
    fullName: "Dr. Bashir Hussain Ebrahimi",
    gender: "Male",
    dateOfBirth: "1979-11-05",
    bloodGroup: "B+",
    phone: "+93 700 123 455",
    email: "bashir.ebrahimi@newlife.com",
    address: "Wazir Akbar Khan",
    city: "Kabul",
    specialization: "Orthopedic Surgeon",
    department: "Orthopedics",
    qualification: "MD, Orthopedic Surgery",
    experience: 18,
    licenseNumber: "AF-MED-10238",
    consultationFee: 2000,
    joiningDate: "2012-01-15",
    employmentType: "Full-time",
    workingDays: ["Sat", "Sun", "Mon", "Wed", "Thu"],
    startTime: "09:00",
    endTime: "16:00",
    status: "Active",
  },
  {
    id: "DOC-006",
    fullName: "Dr. Fariba Rasouli",
    gender: "Female",
    dateOfBirth: "1990-09-14",
    bloodGroup: "A-",
    phone: "+93 700 123 456",
    email: "fariba.rasouli@newlife.com",
    address: "Karte Char",
    city: "Kabul",
    specialization: "Dermatologist",
    department: "Dermatology",
    qualification: "MD, Dermatology",
    experience: 7,
    licenseNumber: "AF-MED-10239",
    consultationFee: 1000,
    joiningDate: "2020-02-03",
    employmentType: "Part-time",
    workingDays: ["Tue", "Wed", "Fri"],
    startTime: "11:00",
    endTime: "15:00",
    status: "Inactive",
  },
];

const getNextId = (list) => {
  const max = list.reduce(
    (m, d) => Math.max(m, parseInt(d.id.replace("DOC-", ""), 10) || 0),
    0
  );
  return `DOC-${String(max + 1).padStart(3, "0")}`;
};

function StatCard({ icon, label, value }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 flex items-center gap-4">
      <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center text-xl">
        <FontAwesomeIcon icon={icon} />
      </div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}

export default function Doctors() {
  const [doctors, setDoctors] = usePersistentState(STORAGE_KEYS.doctors, initialDoctors);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [formOpen, setFormOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [viewingDoctor, setViewingDoctor] = useState(null);
  const [deletingDoctor, setDeletingDoctor] = useState(null);

  const total = doctors.length;
  const active = doctors.filter((d) => d.status === "Active").length;
  const inactive = total - active;
  const totalDepartments = new Set(doctors.map((d) => d.department)).size;

  const filteredDoctors = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return doctors.filter((d) => {
      const matchesSearch =
        term === "" ||
        d.fullName.toLowerCase().includes(term) ||
        d.specialization.toLowerCase().includes(term) ||
        d.department.toLowerCase().includes(term);
      const matchesStatus =
        statusFilter === "all" || d.status.toLowerCase() === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [doctors, searchTerm, statusFilter]);

  const openAdd = () => {
    setEditingDoctor(null);
    setFormOpen(true);
  };

  const openEdit = (doctor) => {
    setEditingDoctor(doctor);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingDoctor(null);
  };

  const handleSave = (data) => {
    if (editingDoctor) {
      setDoctors((prev) =>
        prev.map((d) => (d.id === editingDoctor.id ? { ...d, ...data } : d))
      );
    } else {
      setDoctors((prev) => [...prev, { ...data, id: getNextId(prev) }]);
    }
    closeForm();
  };

  const confirmDelete = () => {
    setDoctors((prev) => prev.filter((d) => d.id !== deletingDoctor.id));
    setDeletingDoctor(null);
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Doctors Management
          </h1>
          <p className="text-gray-500">
            Add, view, update and manage the doctors working at NEWLIFE
            hospital.
          </p>
        </div>
        <button
          onClick={openAdd}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg
          flex items-center justify-center gap-2 shadow-sm cursor-pointer"
        >
          <FontAwesomeIcon icon={faPlus} />
          Add Doctor
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={faUserDoctor} label="Total Doctors" value={total} />
        <StatCard icon={faUserCheck} label="Active Doctors" value={active} />
        <StatCard icon={faUserXmark} label="Inactive Doctors" value={inactive} />
        <StatCard
          icon={faBuilding}
          label="Total Departments"
          value={totalDepartments}
        />
      </div>

      {/* Search + filters */}
      <DoctorFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        resultCount={filteredDoctors.length}
        totalCount={total}
      />

      {/* Table */}
      <DoctorTable
        doctors={filteredDoctors}
        onView={setViewingDoctor}
        onEdit={openEdit}
        onDelete={setDeletingDoctor}
      />

      {/* Add / Edit form */}
      {formOpen && (
        <DoctorForm
          doctor={editingDoctor}
          departments={DEPARTMENTS}
          onSave={handleSave}
          onCancel={closeForm}
        />
      )}

      {/* Doctor profile */}
      {viewingDoctor && (
        <DoctorInfoCard
          doctor={viewingDoctor}
          onClose={() => setViewingDoctor(null)}
          onEdit={(doctor) => {
            setViewingDoctor(null);
            openEdit(doctor);
          }}
        />
      )}

      {/* Delete confirmation */}
      {deletingDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xl">
                <FontAwesomeIcon icon={faTriangleExclamation} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  Delete Doctor
                </h2>
                <p className="text-gray-600 mt-1">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold">{deletingDoctor.fullName}</span>{" "}
                  ({deletingDoctor.id})? This action cannot be undone.
                </p>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeletingDoctor(null)}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}