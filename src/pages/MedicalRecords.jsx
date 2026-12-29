import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers, faCircleCheck, faTriangleExclamation, faClock, faEye, faPen, faPrint,
  faEnvelope, faTrash, faPlus, faFileExport, faMagnifyingGlass, faSliders,
  faList, faTableCells,
} from "@fortawesome/free-solid-svg-icons";
import startPatients from "../JSON/Patients.json"; // used only the first time

const STORAGE_KEY = "patients"; // name shown in Local storage
const PER_PAGE = 5;
const input = "rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm";
const button = `${input} cursor-pointer hover:bg-gray-50 disabled:opacity-40`;
const primary = "cursor-pointer rounded-xl bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-600";

// "High blood sugar, Low hemoglobin" ... taken from the test results
const problems = (p) =>
  Object.entries(p.results || {})
    .filter(([, r]) => r.status && r.status !== "Normal")
    .map(([test, r]) => `${r.status} ${test.toLowerCase()}`)
    .join(", ");
const details = (p) =>
  problems(p) || (Object.keys(p.results || {}).length ? "No problems found" : "No results yet");
const isPending = (p) => (p.tests || []).some((t) => t.status === "Pending");

// Uses the saved date, or the date of the patient's first test
const visitDate = (p) => p.date || p.tests?.[0]?.date || "";

// Doctor name -> department
const DOCTORS = {
  "Dr. Fazela Ahmadi": "Cardiology",
  "Dr. Sharara Naderi": "Pediatrics",
  "Dr. Hajar Ali Zada": "General Medicine",
  "Dr. Habiba Najafi": "Neurology",
  "Dr. Bashir Hussain Ebrahimi": "Orthopedics",
  "Dr. Mahtaba Heravi": "Dermatology",
};

// Sample doctor for each patient ID, used when the patient has none saved
const ASSIGNED = {
  1: "Dr. Hajar Ali Zada",
  2: "Dr. Fazela Ahmadi",
  3: "Dr. Mahtaba Heravi",
  4: "Dr. Fazela Ahmadi",
  5: "Dr. Hajar Ali Zada",
  6: "Dr. Fazela Ahmadi",
  7: "Dr. Habiba Najafi",
  8: "Dr. Bashir Hussain Ebrahimi",
  9: "Dr. Hajar Ali Zada",
  10: "Dr. Sharara Naderi",
};

const withDoctor = (p) => {
  const doctor = p.doctor || ASSIGNED[p.id] || "";
  return { ...p, doctor, department: p.department || DOCTORS[doctor] || "" };
};

const CARDS = [
  { tab: "All", label: "Total Patients", icon: faUsers, test: () => true,
    box: "bg-blue-50 text-blue-600", bar: "bg-blue-500", ring: "ring-blue-500" },
  { tab: "Healthy", label: "No Problems", icon: faCircleCheck,
    test: (p) => details(p) === "No problems found",
    box: "bg-green-100 text-green-600", bar: "bg-green-500", ring: "ring-green-500" },
  { tab: "Attention", label: "Needs Attention", icon: faTriangleExclamation,
    test: (p) => Boolean(problems(p)),
    box: "bg-red-100 text-red-600", bar: "bg-red-500", ring: "ring-red-500" },
  { tab: "Pending", label: "Pending Tests", icon: faClock, test: isPending,
    box: "bg-orange-100 text-orange-600", bar: "bg-orange-500", ring: "ring-orange-500" },
];

function loadPatients() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) return saved.map(withDoctor);
  } catch {
    /* nothing usable saved yet */
  }
  return startPatients.map(withDoctor);
}

const reportLines = (p) => [
  `ID: ${p.id}`,
  `Name: ${p.name}`,
  `Age: ${p.age}`,
  `Gender: ${p.gender || "-"}`,
  `Blood type: ${p.bloodType || "-"}`,
  `Doctor: ${p.doctor || "-"}`,
  `Department: ${p.department || "-"}`,
  `Date: ${visitDate(p) || "-"}`,
  `Details: ${details(p)}`,
  ...Object.entries(p.results || {}).map(([k, r]) => `${k}: ${r.value} (${r.status})`),
];

function printReport(p) {
  const win = window.open("", "_blank");
  if (!win) return window.alert("Please allow pop-ups to print.");
  const title = win.document.createElement("h2");
  title.textContent = "Medical Report";
  win.document.body.appendChild(title);
  reportLines(p).forEach((line) => {
    const row = win.document.createElement("p");
    row.textContent = line;
    win.document.body.appendChild(row);
  });
  win.print();
}

function emailReport(p) {
  const subject = encodeURIComponent(`Medical report: ${p.name}`);
  const body = encodeURIComponent(reportLines(p).join("\n"));
  window.location.href = `mailto:?subject=${subject}&body=${body}`;
}

export default function MedicalRecords() {
  const [data, setData] = useState(loadPatients);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("All");
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [gender, setGender] = useState("All");
  const [sort, setSort] = useState("");
  const [view, setView] = useState("list");
  const [page, setPage] = useState(1);
  const [form, setForm] = useState(null); // { mode: "add" | "edit" | "view", record }

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      setError("Could not save in local storage.");
    }
  }, [data]);

  useEffect(() => setPage(1), [tab, search, gender, sort]);

  const card = CARDS.find((c) => c.tab === tab);
  const q = search.trim().toLowerCase();
  const filtered = data.filter(
    (p) =>
      card.test(p) &&
      (gender === "All" || p.gender === gender) &&
      [p.id, p.name, p.bloodType, p.doctor, p.department, visitDate(p)].join(" ").toLowerCase().includes(q)
  );
  if (sort) {
    filtered.sort((a, b) =>
      String((sort === "date" ? visitDate(a) : a[sort]) ?? "").localeCompare(
        String((sort === "date" ? visitDate(b) : b[sort]) ?? ""), undefined, { numeric: true })
    );
  }

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, pages);
  const rows = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const setField = (key, value) =>
    setForm((f) => ({ ...f, record: { ...f.record, [key]: value } }));

  const save = (e) => {
    e.preventDefault();
    const { mode, record } = form;
    const patient = { ...record, age: Number(record.age) };
    if (mode === "add") {
      setData((list) => {
        const id = Math.max(0, ...list.map((p) => Number(p.id) || 0)) + 1;
        return [...list, { ...patient, id }];
      });
    } else {
      setData((list) => list.map((p) => (p.id === patient.id ? patient : p)));
    }
    setForm(null);
  };

  const remove = (patient) => {
    if (!window.confirm(`Delete ${patient.name}?`)) return;
    setData((list) => list.filter((p) => p.id !== patient.id));
  };

  const exportCsv = () => {
    const cell = (v) => {
      const text = String(v ?? "");
      const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
      return `"${safe.replace(/"/g, '""')}"`;
    };
    const csv = [
      ["ID", "Name", "Age", "Gender", "Blood Type", "Doctor", "Department", "Date"],
      ...filtered.map((p) => [p.id, p.name, p.age, p.gender, p.bloodType, p.doctor, p.department, visitDate(p)]),
    ].map((line) => line.map(cell).join(",")).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "medical-records.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const name = (p) => (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
        {String(p.name || "?").charAt(0).toUpperCase()}
      </span>
      <span className="font-medium text-gray-900">{p.name}</span>
    </div>
  );

  const actions = (p) => (
    <div className="flex justify-end gap-1">
      {[
        ["View", faEye, "bg-blue-50 text-blue-600", () => setForm({ mode: "view", record: p })],
        ["Edit", faPen, "bg-green-50 text-green-600", () => setForm({ mode: "edit", record: p })],
        ["Print", faPrint, "bg-gray-100 text-gray-600", () => printReport(p)],
        ["Email", faEnvelope, "bg-blue-50 text-blue-600", () => emailReport(p)],
        ["Delete", faTrash, "bg-red-50 text-red-600", () => remove(p)],
      ].map(([label, icon, color, onClick]) => (
        <button key={label} title={label} aria-label={label} onClick={onClick}
          className={`h-8 w-8 cursor-pointer rounded-lg ${color}`}>
          <FontAwesomeIcon icon={icon} />
        </button>
      ))}
    </div>
  );

  const readOnly = form?.mode === "view";

  return (
    <div className="space-y-4 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-blue-600">Medical Records</h1>
        <div className="flex gap-2">
          <button className={button} onClick={exportCsv}>
            <FontAwesomeIcon icon={faFileExport} /> Export
          </button>
          <button className={primary}
            onClick={() => setForm({ mode: "add", record: { name: "", age: "", gender: "Male", bloodType: "",
              doctor: "", department: "", date: new Date().toLocaleDateString("en-CA") } })}>
            <FontAwesomeIcon icon={faPlus} /> Add Patient
          </button>
        </div>
      </div>

      {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{error}</p>}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {CARDS.map((c) => {
          const value = data.filter(c.test).length;
          const pct = data.length ? Math.round((value / data.length) * 100) : 0;
          const active = tab === c.tab;
          return (
            <button key={c.tab} aria-pressed={active}
              onClick={() => setTab(active ? "All" : c.tab)}
              className={`cursor-pointer rounded-xl border bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                active ? `border-transparent ring-2 ${c.ring}` : "border-gray-200"
              }`}>
              <div className="flex items-center gap-3">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg ${c.box}`}>
                  <FontAwesomeIcon icon={c.icon} />
                </span>
                <div className="min-w-0">
                  <p className="text-2xl font-bold leading-tight text-gray-900">{value}</p>
                  <p className="truncate text-xs text-gray-500">{c.label}</p>
                </div>
                <span className="ml-auto self-start text-xs font-medium text-gray-400">{pct}%</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-gray-100">
                <div className={`h-full rounded-full ${c.bar}`} style={{ width: `${pct}%` }} />
              </div>
            </button>
          );
        })}
      </div>

      <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap gap-2">
          <label className={`${input} flex min-w-60 flex-1 items-center gap-2`}>
            <FontAwesomeIcon icon={faMagnifyingGlass} className="text-gray-400" />
            <input className="w-full outline-none" value={search} placeholder="Search patients..."
              onChange={(e) => setSearch(e.target.value)} />
          </label>
          <button className={button} onClick={() => setShowFilters(!showFilters)}>
            <FontAwesomeIcon icon={faSliders} /> Filters
          </button>
          <select className={button} value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort: Default</option>
            <option value="name">Name</option>
            <option value="age">Age</option>
            <option value="bloodType">Blood Type</option>
            <option value="doctor">Doctor</option>
            <option value="department">Department</option>
            <option value="date">Date</option>
          </select>
          {[["list", faList], ["grid", faTableCells]].map(([v, icon]) => (
            <button key={v} aria-label={`${v} view`} onClick={() => setView(v)}
              className={`${button} ${view === v ? "text-blue-600 ring-2 ring-blue-500" : ""}`}>
              <FontAwesomeIcon icon={icon} />
            </button>
          ))}
        </div>

        {showFilters && (
          <div className="rounded-xl bg-blue-50 p-4 text-sm">
            <label className="flex w-48 flex-col gap-1">Gender
              <select className={input} value={gender} onChange={(e) => setGender(e.target.value)}>
                <option>All</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </label>
          </div>
        )}

        {view === "list" ? (
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-blue-700 text-xs text-white">
                <tr>
                  {["ID", "Name", "Age", "Blood Type", "Doctor", "Department", "Date", "Actions"].map((h) => (
                    <th key={h} className="p-3 last:text-right">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => (
                  <tr key={p.id} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="p-3">{p.id}</td>
                    <td className="p-3">{name(p)}</td>
                    <td className="p-3">{p.age}</td>
                    <td className="p-3">{p.bloodType || "-"}</td>
                    <td className="p-3">{p.doctor || "-"}</td>
                    <td className="p-3">{p.department || "-"}</td>
                    <td className="p-3 whitespace-nowrap">{visitDate(p) || "-"}</td>
                    <td className="p-3">{actions(p)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {rows.map((p) => (
              <div key={p.id} className="space-y-3 rounded-xl border border-gray-200 p-4 text-sm">
                {name(p)}
                <p>Age: {p.age} | Blood type: {p.bloodType || "-"}</p>
                <p>Doctor: {p.doctor || "-"}</p>
                <p>Department: {p.department || "-"}</p>
                <p>Date: {visitDate(p) || "-"}</p>
                {actions(p)}
              </div>
            ))}
          </div>
        )}

        {rows.length === 0 && <p className="text-center text-sm text-gray-400">No records</p>}

        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Showing {rows.length} of {filtered.length}</span>
          <div className="flex items-center gap-2">
            <button className={button} disabled={current === 1} onClick={() => setPage(current - 1)}>Prev</button>
            <span>{current} / {pages}</span>
            <button className={button} disabled={current === pages} onClick={() => setPage(current + 1)}>Next</button>
          </div>
        </div>
      </div>

      {form && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form onSubmit={save} className="max-h-full w-full max-w-md space-y-3 overflow-y-auto rounded-2xl bg-white p-5">
            <h2 className="text-lg font-bold capitalize">{form.mode} patient</h2>
            {[["name", "Name", "text"], ["age", "Age", "number"]].map(([key, label, type]) => (
              <label key={key} className="flex flex-col gap-1 text-sm">{label}
                <input type={type} min="0" required className={input} disabled={readOnly}
                  value={form.record[key] ?? ""} onChange={(e) => setField(key, e.target.value)} />
              </label>
            ))}
            <label className="flex flex-col gap-1 text-sm">Doctor
              <select className={input} disabled={readOnly} value={form.record.doctor ?? ""}
                onChange={(e) => {
                  setField("doctor", e.target.value);
                  setField("department", DOCTORS[e.target.value] || "");
                }}>
                <option value="">-</option>
                {form.record.doctor && !DOCTORS[form.record.doctor] && <option>{form.record.doctor}</option>}
                {Object.keys(DOCTORS).map((d) => <option key={d}>{d}</option>)}
              </select>
            </label>
            {[["department", "Department", "text"], ["date", "Date", "date"]].map(
              ([key, label, type]) => (
                <label key={key} className="flex flex-col gap-1 text-sm">{label}
                  <input type={type} className={input} disabled={readOnly}
                    value={(key === "date" ? visitDate(form.record) : form.record[key]) ?? ""}
                    onChange={(e) => setField(key, e.target.value)} />
                </label>
              ))}
            {[["gender", "Gender", ["Male", "Female"]],
              ["bloodType", "Blood Type", ["", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]]].map(
              ([key, label, options]) => (
                <label key={key} className="flex flex-col gap-1 text-sm">{label}
                  <select className={input} disabled={readOnly} value={form.record[key] ?? ""}
                    onChange={(e) => setField(key, e.target.value)}>
                    {options.map((o) => <option key={o} value={o}>{o || "-"}</option>)}
                  </select>
                </label>
              ))}
            {readOnly && reportLines(form.record).slice(8).map((line) => (
              <p key={line} className="text-sm text-gray-600">{line}</p>
            ))}
            <div className="flex justify-end gap-2">
              <button type="button" className={button} onClick={() => setForm(null)}>Close</button>
              {!readOnly && <button type="submit" className={primary}>Save</button>}
            </div>
          </form>
        </div>
      )}
    </div>
  );
}