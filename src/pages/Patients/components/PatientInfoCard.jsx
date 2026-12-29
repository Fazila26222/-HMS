import { useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faHospitalUser,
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
} from "@fortawesome/free-solid-svg-icons";
import { getAge, getAgeDetail, formatDate } from "../patientUtils.js";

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
        <p className="text-gray-800 font-medium wrap-break-word">{value || "—"}</p>
      </div>
    </div>
  );
}

function Group({ title, children }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-800 border-b border-gray-200 pb-2 mb-3">
        {title}
      </h3>
      <div className="space-y-4">{children}</div>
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

function Panel({ icon, title, count, children }) {
  return (
    <section className="bg-white border border-gray-200 rounded-lg shadow-sm">
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200">
        <h3 className="flex items-center gap-2 font-semibold text-gray-800">
          <FontAwesomeIcon icon={icon} className="text-blue-500" />
          {title}
        </h3>
        <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-500">
          {count}
        </span>
      </div>
      <div className="p-5 space-y-3">{children}</div>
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
export default function PatientInfoCard({ patient, onClose, onEdit }) {
  const p = patient;
  const topRef = useRef(null);

  // Start at the top of the page when the profile opens.
  useEffect(() => {
    topRef.current?.scrollIntoView({ block: "start" });
  }, []);

  const visits = [...(p.visits ?? [])].sort(newestFirst("date"));
  const admissions = [...(p.admissions ?? [])].sort(newestFirst("admitDate"));
  const records = [...(p.records ?? [])].sort(newestFirst("date"));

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
        <button
          onClick={() => onEdit(p)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 shadow-sm cursor-pointer"
        >
          <FontAwesomeIcon icon={faPenToSquare} />
          Edit Patient
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left: identity + all personal details */}
        <div className="lg:col-span-1 bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          <div className="bg-blue-500 px-5 py-6 text-center">
            <div className="w-24 h-24 mx-auto rounded-full bg-white text-blue-500 flex items-center justify-center text-5xl shadow">
              <FontAwesomeIcon icon={faHospitalUser} />
            </div>
            <h2 className="mt-3 text-xl font-bold text-white wrap-break-word">{p.fullName}</h2>
            <p className="text-blue-100 text-sm">
              {p.gender}, {getAge(p.dateOfBirth)} years
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-3">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white text-blue-500">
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

          <div className="p-5 space-y-6">
            <Group title="Personal Information">
              <InfoItem icon={faUser} label="Gender" value={p.gender} />
              <InfoItem icon={faCalendarDays} label="Date of Birth" value={formatDate(p.dateOfBirth)} />
              <InfoItem icon={faCakeCandles} label="Age" value={getAgeDetail(p.dateOfBirth)} />
              <InfoItem icon={faDroplet} label="Blood Group" value={p.bloodGroup} />
            </Group>
            <Group title="Contact Information">
              <InfoItem icon={faPhone} label="Phone" value={p.phone} />
              <InfoItem icon={faLocationDot} label="Address" value={p.address} />
              <InfoItem icon={faIdBadge} label="Emergency Contact" value={p.emergencyName} />
              <InfoItem icon={faPhone} label="Emergency Phone" value={p.emergencyPhone} />
            </Group>
            <Group title="Medical Information">
              <InfoItem icon={faTriangleExclamation} label="Known Allergies" value={p.allergies} />
            </Group>
            <Group title="Registration">
              <InfoItem icon={faClipboardList} label="Registration Date" value={formatDate(p.registrationDate)} />
              <InfoItem icon={faIdBadge} label="Patient ID" value={p.id} />
            </Group>
          </div>
        </div>

        {/* Right: complete hospital history */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
            <SummaryTile icon={faStethoscope} label="Previous Visits" value={visits.length} />
            <SummaryTile icon={faBed} label="Admissions" value={admissions.length} />
            <SummaryTile icon={faFileMedical} label="Medical Records" value={records.length} />
            <SummaryTile
              icon={faCalendarCheck}
              label="Last Visit"
              value={visits[0] ? formatDate(visits[0].date) : "No visits yet"}
            />
          </div>

          <Panel icon={faStethoscope} title="Previous Visits (OPD)" count={visits.length}>
            {visits.length === 0 && <EmptyNote text="No previous visits recorded." />}
            {visits.map((v, i) => (
              <HistoryCard
                key={`${v.date}-${i}`}
                title={v.department}
                subtitle={formatDate(v.date)}
                badge="OPD"
                rows={[
                  ["Doctor", v.doctor],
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
                  ["Doctor", a.doctor],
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
