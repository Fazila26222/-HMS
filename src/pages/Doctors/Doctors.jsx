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
import DoctorFilters from "./components/DoctorFilters.jsx";
import DoctorTable from "./components/DoctorTable.jsx";
import DoctorForm from "./components/DoctorForm.jsx";
import DoctorInfoCard from "./components/DoctorInfoCard.jsx";
import useCollection from "../../hooks/useCollection.js";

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
  // Doctors are read from, and saved to, server/data/doctors.json through the API.
  const {
    items: doctors,
    loading,
    error: errorMsg,
    create: createDoctor,
    update: updateDoctor,
    remove: removeDoctors,
  } = useCollection("doctors");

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

  // Saves to the JSON file first. If it fails the error is shown inside the form.
  const handleSave = async (data) => {
    if (editingDoctor) {
      await updateDoctor(editingDoctor.id, data);
    } else {
      await createDoctor(data);
    }
    closeForm();
  };

  const confirmDelete = async () => {
    try {
      await removeDoctors(deletingDoctor.id);
    } catch {
      /* the red banner shows the message */
    }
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

      {errorMsg && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3">
          {errorMsg}
        </div>
      )}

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
      {loading ? (
        <p className="text-gray-500">Loading doctors...</p>
      ) : (
        <DoctorTable
          doctors={filteredDoctors}
          onView={setViewingDoctor}
          onEdit={openEdit}
          onDelete={setDeletingDoctor}
        />
      )}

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