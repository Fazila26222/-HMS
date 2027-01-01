import { useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faXmark,
  faPenToSquare,
  faUser,
  faCalendarDays,
  faCalendarCheck,
  faDroplet,
  faPhone,
  faLocationDot,
  faTriangleExclamation,
  faClipboardList,
  faIdBadge,
  faStethoscope,
  faBed,
  faFileMedical,
  faCakeCandles,
  faUserDoctor,
  faNotesMedical,
  faFlask,
  faVial,
  faChartColumn,
} from "@fortawesome/free-solid-svg-icons";
import ProfileImage from "../../../components/ProfileImage.jsx";
import { ageInYears, getAgeLabel, formatDate } from "../patientUtils.js";

const newestFirst = (key) => (a, b) => new Date(b[key]) - new Date(a[key]);
const stayDays = (from, to) =>
  Math.max(1, Math.round((new Date(to) - new Date(from)) / 86400000));

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-9 h-9 shrink-0 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center">
        <FontAwesomeIcon icon={icon} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-gray-800 font-medium wrap-break-word whitespace-pre-line">{value || "—"}</p>
      </div>
    </div>
  );
}

function QuickFact({ label, value }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-gray-500">{label}</dt>
      <dd className="font-semibold text-gray-800 wrap-break-word">{value || "—"}</dd>
    </div>
  );
}

function SummaryTile({ icon, label, value }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-3 flex items-center gap-3">
      <div className="w-10 h-10 shrink-0 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center">
        <FontAwesomeIcon icon={icon} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="font-bold text-gray-800 wrap-break-word">{value}</p>
      </div>
    </div>
  );
}

// Colour for laboratory statuses (tests: Done/Pending, results: Normal/High/Low).
const PILL = {
  Normal: "bg-green-100 text-green-700",
  Done: "bg-green-100 text-green-700",
  Pending: "bg-amber-100 text-amber-700",
  Low: "bg-amber-100 text-amber-700",
  High: "bg-red-100 text-red-700",
};

function StatusPill({ status }) {
  return (
    <span
      className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold ${
        PILL[status] ?? "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}

// Simple bar chart for the tests-per-month numbers.
function MonthlyBars({ values }) {
  const max = Math.max(...values, 1);
  return (
    <div>
      <div className="flex items-end gap-3 h-32">
        {values.map((v, i) => (
          <div key={i} className="flex-1 h-full flex flex-col items-center justify-end">
            <span className="text-xs font-semibold text-gray-700 mb-1">{v}</span>
            <div
              className="w-full bg-blue-500 rounded-t"
              style={{ height: `${Math.max(4, (v / max) * 80)}%` }}
            />
          </div>
        ))}
      </div>
      <div className="flex gap-3 mt-1">
        {values.map((_, i) => (
          <span key={i} className="flex-1 text-center text-xs text-gray-500">
            {i + 1}
          </span>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-2">
        Number of tests per month, in the order stored in the laboratory data.
      </p>
    </div>
  );
}

// A titled card. `count` (optional) shows a small number badge in the header.
function Panel({ icon, title, count, children }) {
  return (
    <section className="bg-white border border-gray-200 rounded-lg shadow-sm">
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200">
        <h3 className="flex items-center gap-2 font-semibold text-gray-800">
          <FontAwesomeIcon icon={icon} className="text-blue-500" />
          {title}
        </h3>
        {count !== undefined && (
          <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-500">
            {count}
          </span>
        )}
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </section>
  );
}

function HistoryCard({ title, subtitle, badge, rows }) {
  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold text-gray-800">{title}</p>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
        {badge && (
          <span className="shrink-0 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-500">
            {badge}
          </span>
        )}
      </div>
      <dl className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="flex gap-2">
            <dt className="text-gray-500 shrink-0">{label}:</dt>
            <dd className="text-gray-800 break-words">{value || "—"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function EmptyNote({ text }) {
  return (
    <p className="text-center text-gray-500 border border-dashed border-gray-300 rounded-lg py-6">
      {text}
    </p>
  );
}

// Full patient profile page (shown in place of the list when "Show" is clicked).
// `doctors` is the list from the Doctors page: names are looked up by ID, never copied.
export default function PatientInfoCard({ patient, doctors = [], onClose, onEdit }) {
  const p = patient;
  const doctorById = (id) => doctors.find((d) => d.id === id);
  const doctorName = (id) =>
    !id ? "Not assigned" : doctorById(id)?.fullName ?? "Doctor no longer available";
  const assigned = doctorById(p.doctorId);
  const topRef = useRef(null);

  // Start at the top of the page when the profile opens.
  useEffect(() => {
    topRef.current?.scrollIntoView({ block: "start" });
  }, []);

  const visits = [...(p.visits ?? [])].sort(newestFirst("date"));
  const admissions = [...(p.admissions ?? [])].sort(newestFirst("admitDate"));
  const records = [...(p.records ?? [])].sort(newestFirst("date"));
  const tests = [...(p.tests ?? [])].sort(newestFirst("date"));
  const results = Object.entries(p.results ?? {});
  const abnormal = results.filter(([, r]) => r.status !== "Normal").length;
  const monthly = p.testsPerMonth ?? [];

  return (
    <div ref={topRef} className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <button
            onClick={onClose}
            className="text-sm text-blue-500 hover:text-blue-400 flex items-center gap-2 mb-1 cursor-pointer"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            Back to Patients
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Patient Profile</h1>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(p)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <FontAwesomeIcon icon={faPenToSquare} />
            Edit Patient
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 bg-white hover:bg-gray-100 flex items-center gap-2 cursor-pointer"
          >
            <FontAwesomeIcon icon={faXmark} />
            Close
          </button>
        </div>
      </div>

      {/* Banner: picture, name, quick facts */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        <div className="h-24 bg-blue-500" />
        <div className="px-6 pb-6">
          <div className="-mt-14 flex flex-col sm:flex-row sm:items-end gap-4">
            <ProfileImage
              name={p.fullName}
              size={112}
              className="ring-4 ring-white shadow"
            />
            <div className="min-w-0 sm:pb-1">
              <h2 className="text-2xl font-bold text-gray-800 wrap-break-word">{p.fullName}</h2>
              <p className="text-gray-500">
                {p.gender}, {ageInYears(p)} years
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-500">
                  {p.id}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    p.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}
                >
                  {p.status}
                </span>
              </div>
            </div>
          </div>
          <dl className="mt-5 pt-4 border-t border-gray-200 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <QuickFact label="Blood Group" value={p.bloodGroup} />
            <QuickFact label="Phone" value={p.phone} />
            <QuickFact label="Assigned Doctor" value={doctorName(p.doctorId)} />
            <QuickFact label="Registered" value={formatDate(p.registrationDate)} />
          </dl>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left: patient information */}
        <div className="lg:col-span-1 space-y-6">
          <Panel icon={faUser} title="Personal Information">
            <InfoItem icon={faUser} label="Gender" value={p.gender} />
            <InfoItem icon={faCalendarDays} label="Date of Birth" value={formatDate(p.dateOfBirth)} />
            <InfoItem icon={faCakeCandles} label="Age" value={getAgeLabel(p)} />
            <InfoItem icon={faDroplet} label="Blood Group" value={p.bloodGroup} />
          </Panel>

          <Panel icon={faPhone} title="Contact Information">
            <InfoItem icon={faPhone} label="Phone" value={p.phone} />
            <InfoItem icon={faLocationDot} label="Address" value={p.address} />
            <InfoItem icon={faIdBadge} label="Emergency Contact" value={p.emergencyName} />
            <InfoItem icon={faPhone} label="Emergency Phone" value={p.emergencyPhone} />
          </Panel>

          <Panel icon={faNotesMedical} title="Medical Information">
            <InfoItem
              icon={faUserDoctor}
              label="Assigned Doctor"
              value={
                assigned
                  ? `${assigned.fullName} (${assigned.specialization}, ${assigned.department})${
                      assigned.status !== "Active" ? " - Inactive" : ""
                    }`
                  : doctorName(p.doctorId)
              }
            />
            <InfoItem icon={faTriangleExclamation} label="Known Allergies" value={p.allergies} />
            <InfoItem icon={faNotesMedical} label="Medical History" value={p.medicalHistory} />
          </Panel>

          <Panel icon={faClipboardList} title="Registration">
            <InfoItem icon={faIdBadge} label="Patient ID" value={p.id} />
            <InfoItem icon={faClipboardList} label="Registration Date" value={formatDate(p.registrationDate)} />
            <InfoItem icon={faClipboardList} label="Status" value={p.status} />
          </Panel>
        </div>

        {/* Right: laboratory data and complete hospital history */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-3">
            <SummaryTile icon={faFlask} label="Laboratory Tests" value={tests.length} />
            <SummaryTile icon={faTriangleExclamation} label="Abnormal Results" value={abnormal} />
            <SummaryTile icon={faStethoscope} label="Previous Visits" value={visits.length} />
            <SummaryTile icon={faBed} label="Admissions" value={admissions.length} />
            <SummaryTile icon={faFileMedical} label="Medical Records" value={records.length} />
            <SummaryTile
              icon={faCalendarCheck}
              label="Last Visit"
              value={visits[0] ? formatDate(visits[0].date) : "No visits yet"}
            />
          </div>

          <Panel icon={faFlask} title="Laboratory Tests" count={tests.length}>
            {tests.length === 0 && <EmptyNote text="No laboratory tests recorded." />}
            {tests.map((t, i) => (
              <div
                key={`${t.name}-${t.date}-${i}`}
                className="flex items-center justify-between gap-3 border border-gray-200 rounded-lg p-4"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-gray-800">{t.name}</p>
                  <p className="text-sm text-gray-500">{formatDate(t.date)}</p>
                </div>
                <StatusPill status={t.status} />
              </div>
            ))}
          </Panel>

          <Panel icon={faVial} title="Laboratory Results" count={results.length}>
            {results.length === 0 ? (
              <EmptyNote text="No laboratory results available." />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {results.map(([name, r]) => (
                  <div key={name} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm text-gray-500">{name}</p>
                      <StatusPill status={r.status} />
                    </div>
                    <p className="mt-1 text-xl font-bold text-gray-800">{r.value}</p>
                  </div>
                ))}
              </div>
            )}
          </Panel>

          {monthly.length > 0 && (
            <Panel icon={faChartColumn} title="Monthly Test Statistics">
              <MonthlyBars values={monthly} />
            </Panel>
          )}

          <Panel icon={faStethoscope} title="Previous Visits (OPD)" count={visits.length}>
            {visits.length === 0 && <EmptyNote text="No previous visits recorded." />}
            {visits.map((v, i) => (
              <HistoryCard
                key={`${v.date}-${i}`}
                title={doctorById(v.doctorId)?.department ?? "Outpatient Visit"}
                subtitle={formatDate(v.date)}
                badge="OPD"
                rows={[
                  ["Doctor", doctorName(v.doctorId)],
                  ["Reason", v.reason],
                  ["Diagnosis", v.diagnosis],
                ]}
              />
            ))}
          </Panel>

          <Panel icon={faBed} title="Admissions (IPD)" count={admissions.length}>
            {admissions.length === 0 && <EmptyNote text="No admissions recorded." />}
            {admissions.map((a, i) => (
              <HistoryCard
                key={`${a.admitDate}-${i}`}
                title={`${a.ward}, Bed ${a.bed}`}
                subtitle={`${formatDate(a.admitDate)} to ${
                  a.dischargeDate ? formatDate(a.dischargeDate) : "present"
                }`}
                badge={a.dischargeDate ? "Discharged" : "Admitted"}
                rows={[
                  ["Doctor", doctorName(a.doctorId)],
                  ["Reason", a.reason],
                  [
                    "Stay",
                    a.dischargeDate
                      ? `${stayDays(a.admitDate, a.dischargeDate)} day(s)`
                      : "Currently admitted",
                  ],
                ]}
              />
            ))}
          </Panel>

          <Panel icon={faFileMedical} title="Medical Records" count={records.length}>
            {records.length === 0 && <EmptyNote text="No medical records available." />}
            {records.map((r, i) => (
              <HistoryCard
                key={`${r.date}-${i}`}
                title={r.title}
                subtitle={formatDate(r.date)}
                badge={r.type}
                rows={[["Notes", r.note]]}
              />
            ))}
          </Panel>
        </div>
      </div>
    </div>
  );
}