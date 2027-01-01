import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faTrash,
  faUsers,
  faUserCheck,
  faUserXmark,
  faPrint,
  faFileExcel,
  faFilePdf,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";

import PatientFilters from "./components/PatientFilters.jsx";
import PatientTable from "./components/PatientTable.jsx";
import PatientForm from "./components/PatientForm.jsx";
import PatientInfoCard from "./components/PatientInfoCard.jsx";
import {
  exportToExcel,
  exportToPdf,
  printPatients,
} from "./patientUtils.js";
import useCollection from "../../hooks/useCollection.js";

const PAGE_SIZE = 10;

function StatCard({ icon, label, value }) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-xl text-blue-500">
        <FontAwesomeIcon icon={icon} />
      </div>

      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}

export default function Patients() {
  // Patient and doctor records are loaded and saved through the API.
  const {
    items: patients = [],
    loading,
    error: patientsError,
    create: createPatient,
    update: updatePatient,
    remove: removePatients,
  } = useCollection("patients");

  const {
    items: doctors = [],
    error: doctorsError,
  } = useCollection("doctors");

  const [searchTerm, setSearchTerm] = useState("");
  const [genderFilter, setGenderFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);

  const [formOpen, setFormOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [viewingId, setViewingId] = useState(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const total = patients.length;
  const active = patients.filter(
    (patient) => patient.status?.toLowerCase() === "active"
  ).length;
  const inactive = total - active;

  // Always use the latest patient data returned by the collection hook.
  const viewingPatient =
    patients.find((patient) => patient.id === viewingId) ?? null;

  const filteredPatients = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const normalizedTerm = term.replace(/\s/g, "");

    return patients.filter((patient) => {
      const fullName = (patient.fullName ?? "").toLowerCase();
      const id = String(patient.id ?? "").toLowerCase();
      const phone = (patient.phone ?? "").replace(/\s/g, "");
      const gender = (patient.gender ?? "").toLowerCase();
      const status = (patient.status ?? "").toLowerCase();

      const matchesSearch =
        term === "" ||
        fullName.includes(term) ||
        id.includes(term) ||
        phone.includes(normalizedTerm);

      const matchesGender =
        genderFilter === "all" || gender === genderFilter;

      const matchesStatus =
        statusFilter === "all" || status === statusFilter;

      return matchesSearch && matchesGender && matchesStatus;
    });
  }, [patients, searchTerm, genderFilter, statusFilter]);

  const hasFilters =
    searchTerm !== "" ||
    genderFilter !== "all" ||
    statusFilter !== "all";

  const resetView = () => {
    setPage(1);
    setSelectedIds([]);
  };

  const changeSearch = (value) => {
    setSearchTerm(value);
    resetView();
  };

  const changeGender = (value) => {
    setGenderFilter(value);
    resetView();
  };

  const changeStatus = (value) => {
    setStatusFilter(value);
    resetView();
  };

  const clearFilters = () => {
    setSearchTerm("");
    setGenderFilter("all");
    setStatusFilter("all");
    resetView();
  };

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredPatients.length / PAGE_SIZE)
  );
  const safePage = Math.min(page, totalPages);
  const pageRows = filteredPatients.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  // Selection applies to the visible page when using Select All.
  const pageIds = pageRows.map((patient) => patient.id);
  const allPageSelected =
    pageIds.length > 0 &&
    pageIds.every((id) => selectedIds.includes(id));

  const toggleSelect = (id) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((selectedId) => selectedId !== id)
        : [...previous, id]
    );
  };

  const toggleSelectAll = () => {
    setSelectedIds((previous) =>
      allPageSelected
        ? previous.filter((id) => !pageIds.includes(id))
        : [...new Set([...previous, ...pageIds])]
    );
  };

  // Export selected patients, or all patients matching the current filters.
  const exportList =
    selectedIds.length > 0
      ? patients.filter((patient) => selectedIds.includes(patient.id))
      : filteredPatients;

  const selectedPatients = patients.filter((patient) =>
    selectedIds.includes(patient.id)
  );

  const openAdd = () => {
    setEditingPatient(null);
    setFormOpen(true);
  };

  const openEdit = (patient) => {
    setEditingPatient(patient);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingPatient(null);
  };

  const handleSave = async (data) => {
    if (editingPatient) {
      await updatePatient(editingPatient.id, data);
    } else {
      await createPatient({
        visits: [],
        admissions: [],
        records: [],
        ...data,
      });
    }

    closeForm();
  };

  const confirmDelete = async () => {
    if (selectedIds.length === 0) {
      setConfirmingDelete(false);
      return;
    }

    try {
      setDeleteError("");
      await removePatients(selectedIds);
      setSelectedIds([]);
      setConfirmingDelete(false);
    } catch (error) {
      setDeleteError(
        error?.message || "Unable to delete the selected patients."
      );
    }
  };

  const toolbarButtonClass =
    "flex items-center gap-2 rounded-lg border border-blue-500 bg-white px-3 py-2 text-sm text-blue-500 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50";

  // Show the selected patient's profile instead of the patient list.
  if (viewingPatient) {
    return (
      <>
        <PatientInfoCard
          patient={viewingPatient}
          doctors={doctors}
          onClose={() => setViewingId(null)}
          onEdit={openEdit}
        />

        {formOpen && (
          <PatientForm
            patient={editingPatient}
            doctors={doctors}
            onSave={handleSave}
            onCancel={closeForm}
          />
        )}
      </>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Patients Management
          </h1>
          <p className="text-gray-500">
            Register, search, and manage patient records at NEWLIFE Hospital.
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-500 px-4 py-2 text-white shadow-sm hover:bg-blue-600"
        >
          <FontAwesomeIcon icon={faPlus} />
          Add Patient
        </button>
      </div>

      {/* API error messages */}
      {(patientsError || doctorsError) && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700"
        >
          {patientsError || doctorsError}
        </div>
      )}

      {deleteError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700"
        >
          {deleteError}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard icon={faUsers} label="Total Patients" value={total} />
        <StatCard icon={faUserCheck} label="Active Patients" value={active} />
        <StatCard icon={faUserXmark} label="Inactive Patients" value={inactive} />
      </div>

      {/* Search and filters */}
      <PatientFilters
        searchTerm={searchTerm}
        onSearchChange={changeSearch}
        genderFilter={genderFilter}
        onGenderChange={changeGender}
        statusFilter={statusFilter}
        onStatusChange={changeStatus}
        hasFilters={hasFilters}
        onClear={clearFilters}
        resultCount={filteredPatients.length}
        totalCount={total}
      />

      {/* Patient list toolbar */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Patients List
          </h2>

          <p className="text-sm text-gray-500">
            {selectedIds.length > 0 ? (
              <>
                {selectedIds.length} selected. Delete, Print, Excel, and PDF
                will use only the selected patients.{" "}
                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  className="cursor-pointer text-blue-500 hover:underline"
                >
                  Clear selection
                </button>
              </>
            ) : (
              "Select patients in the table to delete or export them. Exports use all patients matching the current filters."
            )}
          </p>
        </div>

        <div className="flex flex-col gap-1.5 md:items-end">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={toolbarButtonClass}
              disabled={exportList.length === 0}
              onClick={() => printPatients(exportList)}
            >
              <FontAwesomeIcon icon={faPrint} />
              Print List
            </button>

            <button
              type="button"
              className={toolbarButtonClass}
              disabled={exportList.length === 0}
              onClick={() => exportToExcel(exportList)}
            >
              <FontAwesomeIcon icon={faFileExcel} />
              Export Excel
            </button>

            <button
              type="button"
              className={toolbarButtonClass}
              disabled={exportList.length === 0}
              onClick={() => exportToPdf(exportList)}
            >
              <FontAwesomeIcon icon={faFilePdf} />
              Download PDF
            </button>
          </div>

          <div className="min-h-7">
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={() => {
                setDeleteError("");
                setConfirmingDelete(true);
              }}
              className={`flex items-center gap-2 rounded-md px-2 py-1 text-sm transition-colors ${
                selectedIds.length > 0
                  ? "cursor-pointer text-red-600 hover:bg-red-50"
                  : "cursor-not-allowed text-gray-400"
              }`}
            >
              <FontAwesomeIcon icon={faTrash} className="text-xs" />
              Delete Selected ({selectedIds.length})
            </button>
          </div>
        </div>
      </div>

      {/* Patient table */}
      {loading ? (
        <p className="text-gray-500">Loading patients...</p>
      ) : (
        <PatientTable
          patients={pageRows}
          selectedIds={selectedIds}
          allSelected={allPageSelected}
          onToggleSelect={toggleSelect}
          onToggleSelectAll={toggleSelectAll}
          onView={(patient) => setViewingId(patient.id)}
          onEdit={openEdit}
          page={safePage}
          pageSize={PAGE_SIZE}
          totalCount={filteredPatients.length}
          onPageChange={setPage}
        />
      )}

      {/* Add or edit patient form */}
      {formOpen && (
        <PatientForm
          patient={editingPatient}
          doctors={doctors}
          onSave={handleSave}
          onCancel={closeForm}
        />
      )}

      {/* Delete confirmation dialog */}
      {confirmingDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-patients-title"
            className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100 text-xl text-red-600">
                <FontAwesomeIcon icon={faTriangleExclamation} />
              </div>

              <div className="min-w-0">
                <h2
                  id="delete-patients-title"
                  className="text-lg font-bold text-gray-800"
                >
                  Delete{" "}
                  {selectedPatients.length === 1 ? "Patient" : "Patients"}
                </h2>

                <p className="mt-1 text-gray-600">
                  Are you sure you want to delete{" "}
                  {selectedPatients.length === 1
                    ? "this patient"
                    : `these ${selectedPatients.length} patients`}
                  ? This action cannot be undone.
                </p>

                <ul className="mt-2 max-h-32 space-y-0.5 overflow-y-auto text-sm text-gray-800">
                  {selectedPatients.map((patient) => (
                    <li key={patient.id}>
                      <span className="font-semibold">
                        {patient.fullName}
                      </span>{" "}
                      ({patient.id})
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmingDelete(false)}
                className="cursor-pointer rounded-lg border border-gray-300 px-4 py-2 text-gray-600 hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                disabled={selectedPatients.length === 0}
                className="cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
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
