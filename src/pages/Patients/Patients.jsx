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
import { exportToExcel, exportToPdf, printPatients } from "./patientUtils.js";

const PAGE_SIZE = 10;

// Small helpers that keep the sample history readable.
const visit = (date, doctor, department, reason, diagnosis) => ({ date, doctor, department, reason, diagnosis });
const admission = (admitDate, dischargeDate, ward, bed, reason, doctor) => ({ admitDate, dischargeDate, ward, bed, reason, doctor });
const record = (date, type, title, note) => ({ date, type, title, note });

const initialPatients = [
  {
    id: "PAT-001", fullName: "Ahmad Wali", gender: "Male", dateOfBirth: "1985-04-12", bloodGroup: "B+",
    phone: "+93 700 112 233", address: "Kart-e-Parwan, Kabul", registrationDate: "2025-02-14",
    emergencyName: "Zahra Wali (Wife)", emergencyPhone: "+93 700 112 244", allergies: "Penicillin", status: "Active",
    visits: [
      visit("2025-02-14", "Dr. Sarah Rahman", "Cardiology", "Chest discomfort on exertion", "Suspected stable angina"),
      visit("2025-09-03", "Dr. Sarah Rahman", "Cardiology", "Follow-up", "Controlled hypertension"),
      visit("2026-05-20", "Dr. Tanvir Ahmed", "General Medicine", "Fever and cough", "Viral upper respiratory infection"),
    ],
    admissions: [
      admission("2025-02-16", "2025-02-20", "Cardiac Ward", "B-04", "Angiography and observation", "Dr. Sarah Rahman"),
    ],
    records: [
      record("2025-02-15", "Lab Report", "ECG and Lipid Profile", "Elevated LDL; ECG shows mild ST changes."),
      record("2025-02-17", "Radiology", "Coronary Angiography", "Mild single-vessel narrowing; medical management advised."),
      record("2025-09-03", "Prescription", "Cardiac medication", "Atorvastatin 20 mg and Amlodipine 5 mg daily."),
    ],
  },
  {
    id: "PAT-002", fullName: "Fatima Zahra", gender: "Female", dateOfBirth: "1992-09-03", bloodGroup: "O+",
    phone: "+93 799 223 344", address: "Dasht-e-Barchi, Kabul", registrationDate: "2025-03-02",
    emergencyName: "Hussain Ali (Husband)", emergencyPhone: "+93 799 223 355", allergies: "None", status: "Active",
    visits: [
      visit("2025-03-02", "Dr. Tanvir Ahmed", "General Medicine", "Fatigue and headache", "Iron deficiency anemia"),
      visit("2025-06-18", "Dr. Tanvir Ahmed", "General Medicine", "Follow-up", "Anemia improving"),
    ],
    admissions: [],
    records: [
      record("2025-03-02", "Lab Report", "Complete Blood Count", "Hemoglobin 9.8 g/dL (low)."),
      record("2025-06-18", "Lab Report", "CBC Follow-up", "Hemoglobin 11.9 g/dL."),
    ],
  },
  {
    id: "PAT-003", fullName: "Mohammad Yasin", gender: "Male", dateOfBirth: "1970-01-20", bloodGroup: "A+",
    phone: "+93 777 334 455", address: "Shahr-e-Naw, Herat", registrationDate: "2024-11-18",
    emergencyName: "Abdul Basir Yasin (Son)", emergencyPhone: "+93 777 334 466", allergies: "None", status: "Active",
    visits: [
      visit("2024-11-18", "Dr. Imran Hossain", "Neurology", "Recurrent headaches and dizziness", "Hypertension-related headache"),
      visit("2025-04-09", "Dr. Imran Hossain", "Neurology", "Follow-up", "Blood pressure controlled"),
      visit("2026-08-12", "Dr. Tanvir Ahmed", "General Medicine", "Routine check-up", "Healthy; continue medication"),
    ],
    admissions: [
      admission("2025-01-07", "2025-01-10", "Male Ward", "B-11", "Hypertensive episode observation", "Dr. Imran Hossain"),
    ],
    records: [
      record("2024-11-18", "Radiology", "CT Scan - Head", "No acute abnormality."),
      record("2025-04-09", "Prescription", "Antihypertensive", "Amlodipine 5 mg daily."),
    ],
  },
  {
    id: "PAT-004", fullName: "Maryam Ahmadi", gender: "Female", dateOfBirth: "2001-06-15", bloodGroup: "AB+",
    phone: "+93 788 445 566", address: "Jada-e-Maiwand, Kandahar", registrationDate: "2026-01-10",
    emergencyName: "Gul Ahmad Ahmadi (Father)", emergencyPhone: "+93 788 445 577", allergies: "Aspirin", status: "Active",
    visits: [
      visit("2026-01-10", "Dr. Farzana Akter", "Dermatology", "Persistent skin rash", "Contact dermatitis"),
      visit("2026-02-24", "Dr. Farzana Akter", "Dermatology", "Follow-up", "Rash resolved"),
    ],
    admissions: [],
    records: [
      record("2026-01-10", "Prescription", "Topical corticosteroid", "Hydrocortisone 1% cream twice daily for 10 days."),
    ],
  },
  {
    id: "PAT-005", fullName: "Ali Reza", gender: "Male", dateOfBirth: "1998-12-08", bloodGroup: "O-",
    phone: "+93 700 556 677", address: "Sar-e-Pul Road, Mazar-i-Sharif", registrationDate: "2025-07-21",
    emergencyName: "Mohammad Reza (Brother)", emergencyPhone: "+93 700 556 688", allergies: "None", status: "Inactive",
    visits: [
      visit("2025-07-21", "Dr. Kamal Uddin", "Orthopedics", "Knee pain after a fall", "Medial meniscus strain"),
      visit("2025-09-02", "Dr. Kamal Uddin", "Orthopedics", "Follow-up", "Physiotherapy advised"),
    ],
    admissions: [
      admission("2025-07-22", "2025-07-25", "Orthopedic Ward", "B-07", "Knee MRI and immobilization", "Dr. Kamal Uddin"),
    ],
    records: [
      record("2025-07-22", "Radiology", "MRI - Right Knee", "Grade I meniscus strain; no ligament tear."),
    ],
  },
  {
    id: "PAT-006", fullName: "Zainab Rahimi", gender: "Female", dateOfBirth: "1988-02-27", bloodGroup: "A-",
    phone: "+93 799 667 788", address: "Karte Se, Kabul", registrationDate: "2025-05-09",
    emergencyName: "Nasir Rahimi (Husband)", emergencyPhone: "+93 799 667 799", allergies: "Dust, Sulfa drugs", status: "Active",
    visits: [
      visit("2025-05-09", "Dr. Tanvir Ahmed", "General Medicine", "Persistent cough and wheezing", "Mild bronchial asthma"),
      visit("2025-11-14", "Dr. Tanvir Ahmed", "General Medicine", "Asthma review", "Well controlled"),
    ],
    admissions: [
      admission("2025-12-02", "2025-12-05", "Female Ward", "B-03", "Acute asthma exacerbation", "Dr. Tanvir Ahmed"),
    ],
    records: [
      record("2025-05-09", "Prescription", "Reliever inhaler", "Salbutamol inhaler as needed."),
      record("2025-05-10", "Radiology", "Chest X-Ray", "Clear lung fields."),
    ],
  },
  {
    id: "PAT-007", fullName: "Hamidullah Sediqi", gender: "Male", dateOfBirth: "1962-08-30", bloodGroup: "B-",
    phone: "+93 770 778 899", address: "Kama Road, Jalalabad", registrationDate: "2024-09-05",
    emergencyName: "Najibullah Sediqi (Son)", emergencyPhone: "+93 770 778 900", allergies: "None", status: "Inactive",
    visits: [
      visit("2024-09-05", "Dr. Sarah Rahman", "Cardiology", "Shortness of breath", "Mild congestive heart failure"),
      visit("2025-02-11", "Dr. Sarah Rahman", "Cardiology", "Follow-up", "Stable on medication"),
    ],
    admissions: [
      admission("2024-09-06", "2024-09-13", "Cardiac Ward", "B-02", "Heart failure management", "Dr. Sarah Rahman"),
    ],
    records: [
      record("2024-09-06", "Lab Report", "Cardiac Markers and Echocardiogram", "Reduced ejection fraction (40%)."),
      record("2025-02-11", "Prescription", "Heart failure medication", "Furosemide 40 mg and Carvedilol 6.25 mg."),
    ],
  },
  {
    id: "PAT-008", fullName: "Amina Noori", gender: "Female", dateOfBirth: "2015-03-18", bloodGroup: "O+",
    phone: "+93 786 889 900", address: "Taimani, Kabul", registrationDate: "2026-03-22",
    emergencyName: "Abdul Qadir Noori (Father)", emergencyPhone: "+93 786 889 911", allergies: "Peanuts", status: "Active",
    visits: [
      visit("2026-03-22", "Dr. Nusrat Jahan", "Pediatrics", "Fever and sore throat", "Tonsillitis"),
      visit("2026-04-05", "Dr. Nusrat Jahan", "Pediatrics", "Follow-up", "Recovered"),
      visit("2026-10-10", "Dr. Nusrat Jahan", "Pediatrics", "Vaccination visit", "Routine immunization"),
    ],
    admissions: [],
    records: [
      record("2026-03-22", "Prescription", "Antibiotic course", "Amoxicillin 250 mg, three times daily for 7 days."),
      record("2026-10-10", "Vaccination", "Booster dose", "Td booster administered."),
    ],
  },
  {
    id: "PAT-009", fullName: "Abdul Rahman Karimi", gender: "Male", dateOfBirth: "1979-10-11", bloodGroup: "AB-",
    phone: "+93 700 990 011", address: "Aino Mina, Kandahar", registrationDate: "2025-10-30",
    emergencyName: "Sakina Karimi (Wife)", emergencyPhone: "+93 700 990 022", allergies: "None", status: "Active",
    visits: [
      visit("2025-10-30", "Dr. Kamal Uddin", "Orthopedics", "Lower back pain", "Lumbar disc strain"),
      visit("2026-01-15", "Dr. Kamal Uddin", "Orthopedics", "Follow-up", "Improved with physiotherapy"),
    ],
    admissions: [],
    records: [
      record("2025-10-31", "Radiology", "X-Ray - Lumbar Spine", "Mild disc space narrowing at L4-L5."),
    ],
  },
  {
    id: "PAT-010", fullName: "Khadija Hashimi", gender: "Female", dateOfBirth: "1995-05-25", bloodGroup: "B+",
    phone: "+93 799 001 122", address: "Chaharrahi Qambar, Kabul", registrationDate: "2026-06-14",
    emergencyName: "Mustafa Hashimi (Brother)", emergencyPhone: "+93 799 001 133", allergies: "None", status: "Inactive",
    visits: [
      visit("2026-06-14", "Dr. Farzana Akter", "Dermatology", "Acne and skin sensitivity", "Moderate acne vulgaris"),
    ],
    admissions: [],
    records: [
      record("2026-06-14", "Prescription", "Acne treatment", "Benzoyl peroxide 2.5% gel every night."),
    ],
  },
];

const getNextId = (list) => {
  const max = list.reduce(
    (m, p) => Math.max(m, parseInt(p.id.replace("PAT-", ""), 10) || 0),
    0
  );
  return `PAT-${String(max + 1).padStart(3, "0")}`;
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

export default function Patients() {
  const [patients, setPatients] = useState(initialPatients);
  const [searchTerm, setSearchTerm] = useState("");
  const [genderFilter, setGenderFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);

  const [formOpen, setFormOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [viewingId, setViewingId] = useState(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const total = patients.length;
  const active = patients.filter((p) => p.status === "Active").length;
  const inactive = total - active;
  // The profile page always shows the latest saved data for this patient.
  const viewingPatient = patients.find((p) => p.id === viewingId) ?? null;

  const filteredPatients = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return patients.filter((p) => {
      const matchesSearch =
        term === "" ||
        p.fullName.toLowerCase().includes(term) ||
        p.id.toLowerCase().includes(term) ||
        p.phone.replace(/\s/g, "").includes(term.replace(/\s/g, ""));
      const matchesGender =
        genderFilter === "all" || p.gender.toLowerCase() === genderFilter;
      const matchesStatus =
        statusFilter === "all" || p.status.toLowerCase() === statusFilter;
      return matchesSearch && matchesGender && matchesStatus;
    });
  }, [patients, searchTerm, genderFilter, statusFilter]);

  const hasFilters =
    searchTerm !== "" || genderFilter !== "all" || statusFilter !== "all";

  // Any filter change goes back to page 1 and clears the selection.
  const resetView = () => {
    setPage(1);
    setSelectedIds([]);
  };
  const changeSearch = (v) => { setSearchTerm(v); resetView(); };
  const changeGender = (v) => { setGenderFilter(v); resetView(); };
  const changeStatus = (v) => { setStatusFilter(v); resetView(); };
  const clearFilters = () => {
    setSearchTerm("");
    setGenderFilter("all");
    setStatusFilter("all");
    resetView();
  };

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredPatients.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageRows = filteredPatients.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  // Selection (checkboxes)
  const pageIds = pageRows.map((p) => p.id);
  const allPageSelected = pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id));
  const toggleSelect = (id) =>
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const toggleSelectAll = () =>
    setSelectedIds((prev) =>
      allPageSelected
        ? prev.filter((id) => !pageIds.includes(id))
        : [...new Set([...prev, ...pageIds])]
    );

  // Print / Excel / PDF: selected patients if any, otherwise the whole filtered list.
  const exportList =
    selectedIds.length > 0
      ? patients.filter((p) => selectedIds.includes(p.id))
      : filteredPatients;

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

  const handleSave = (data) => {
    if (editingPatient) {
      setPatients((prev) =>
        prev.map((p) => (p.id === editingPatient.id ? { ...p, ...data } : p))
      );
    } else {
      setPatients((prev) => [
        ...prev,
        { visits: [], admissions: [], records: [], ...data, id: getNextId(prev) },
      ]);
    }
    closeForm();
  };

  // Delete every selected patient (the Delete Selected button above the table).
  const selectedPatients = patients.filter((p) => selectedIds.includes(p.id));
const confirmDelete = () => {
  if (selectedIds.length === 0) return;

  setPatients((prev) => prev.filter((p) => !selectedIds.includes(p.id)));
  setSelectedIds([]);
  setConfirmingDelete(false);
};

  const noRows = exportList.length === 0;
  const toolbarBtn =
    "px-3 py-2 rounded-lg border border-blue-500 text-blue-500 bg-white hover:bg-blue-50 " +
    "flex items-center gap-2 text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  // "Show" opens the full profile page in place of the list (filters, page and ticks are kept).
  if (viewingPatient) {
    return (
      <>
        <PatientInfoCard
          patient={viewingPatient}
          onClose={() => setViewingId(null)}
          onEdit={openEdit}
        />
        {formOpen && (
          <PatientForm patient={editingPatient} onSave={handleSave} onCancel={closeForm} />
        )}
      </>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Patients Management</h1>
          <p className="text-gray-500">
            Register, search and manage patient records at NEWLIFE hospital.
          </p>
        </div>
        <button
          onClick={openAdd}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg
          flex items-center justify-center gap-2 shadow-sm cursor-pointer"
        >
          <FontAwesomeIcon icon={faPlus} />
          Add Patient
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={faUsers} label="Total Patients" value={total} />
        <StatCard icon={faUserCheck} label="Active Patients" value={active} />
        <StatCard icon={faUserXmark} label="Inactive Patients" value={inactive} />
      </div>

      {/* Search + filters */}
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

      {/* List toolbar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Patients List</h2>
          <p className="text-sm text-gray-500">
            {selectedIds.length > 0 ? (
              <>
                {selectedIds.length} selected. Delete, Print, Excel and PDF will use only the selected patients.{" "}
                <button
                  onClick={() => setSelectedIds([])}
                  className="text-blue-500 hover:underline cursor-pointer"
                >
                  Clear selection
                </button>
              </>
            ) : (
              "Tick patients in the table to delete them. Print, Excel and PDF use all patients matching and filters."
            )}
          </p>
        </div>
        <div className="flex flex-col gap-1.5 md:items-end">
          <div className="flex flex-wrap gap-2">
            <button className={toolbarBtn} disabled={noRows} onClick={() => printPatients(exportList)}>
              <FontAwesomeIcon icon={faPrint} />
              Print List
            </button>
            <button className={toolbarBtn} disabled={noRows} onClick={() => exportToExcel(exportList)}>
              <FontAwesomeIcon icon={faFileExcel} />
              Export Excel
            </button>
            <button className={toolbarBtn} disabled={noRows} onClick={() => exportToPdf(exportList)}>
              <FontAwesomeIcon icon={faFilePdf} />
              Download PDF
            </button>
          </div>
          {/* Delete appears only when patients are ticked. The fixed height stops the page from jumping. */}
         <div className="min-h-7">
            <button
 className={`px-2 py-1 rounded-md text-sm flex items-center gap-2 cursor-pointer transition-colors ${
  selectedIds.length > 0
    ? "text-red-600 hover:bg-red-50"
    : "text-gray-500 hover:text-red-600 hover:bg-red-50"
}`}
    onClick={() => setConfirmingDelete(true)}
  >
    <FontAwesomeIcon icon={faTrash} className="text-xs" />
    Delete Selected ({selectedIds.length})
  </button>
</div>
        </div>
      </div>

      {/* Table */}
      <PatientTable
        patients={pageRows}
        selectedIds={selectedIds}
        allSelected={allPageSelected}
        onToggleSelect={toggleSelect}
        onToggleSelectAll={toggleSelectAll}
        onView={(p) => setViewingId(p.id)}
        onEdit={openEdit}
        page={safePage}
        pageSize={PAGE_SIZE}
        totalCount={filteredPatients.length}
        onPageChange={setPage}
      />

      {formOpen && (
        <PatientForm patient={editingPatient} onSave={handleSave} onCancel={closeForm} />
      )}

      {confirmingDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xl">
                <FontAwesomeIcon icon={faTriangleExclamation} />
              </div>
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-gray-800">
                  Delete {selectedPatients.length === 1 ? "Patient" : "Patients"}
                </h2>
                <p className="text-gray-600 mt-1">
                  Are you sure you want to delete{" "}
                  {selectedPatients.length === 1
                    ? "this patient"
                    : `these ${selectedPatients.length} patients`}
                  ? This action cannot be undone.
                </p>
                <ul className="mt-2 max-h-32 overflow-y-auto text-sm text-gray-800 space-y-0.5">
                  {selectedPatients.map((p) => (
                    <li key={p.id}>
                      <span className="font-semibold">{p.fullName}</span> ({p.id})
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setConfirmingDelete(false)}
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