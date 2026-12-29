import { useState } from "react";
import { CrudTable, Badge } from "./Shared";
import xrayImg from "../assets/x-ray.jpg";

const fields = [
  { key: "patient", label: "Patient" },
  { key: "test", label: "Test", options: ["Blood count", "Blood sugar", "Urine test", "X-ray", "Lipid profile"] },
  { key: "date", label: "Date", type: "date" },
  { key: "status", label: "Status", options: ["Pending", "In progress", "Completed"] },
];
const tone = { Pending: "red", "In progress": "yellow", Completed: "blue" };
const card = "bg-white border border-gray-200 rounded-2xl shadow-sm p-5";

// sample data for each patient
const sample = {
  "Sample Patient A": {
    email: "",
    results: [["Hemoglobin", "13.8 g/dL", "Normal"], ["Blood sugar", "126 mg/dL", "High"], ["Cholesterol", "182 mg/dL", "Normal"], ["Platelets", "250k /µL", "Normal"]],
    trend: [12, 20, 17, 30, 26, 38],
  },
  "Sample Patient B": {
    email: "",
    results: [["Hemoglobin", "14.6 g/dL", "Normal"], ["Blood sugar", "92 mg/dL", "Normal"], ["Cholesterol", "228 mg/dL", "High"], ["Platelets", "210k /µL", "Normal"]],
    trend: [30, 24, 26, 18, 15, 11],
  },
};
const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function Laboratory() {
  const [rows, setRows] = useState([
    { id: 1, patient: "Sample Patient A", test: "Blood count", date: "2026-12-17", status: "Pending" },
    { id: 2, patient: "Sample Patient B", test: "X-ray", date: "2026-12-16", status: "Completed" },
  ]);
  const [name, setName] = useState("Sample Patient A");
  const [xrays, setXrays] = useState({ "Sample Patient B": xrayImg });
  const names = [...new Set(rows.map((r) => r.patient))];
  const selected = names.includes(name) ? name : names[0];
  const mine = rows.filter((r) => r.patient === selected);
  const showXray = mine.some((r) => r.test === "X-ray");
  const { email = "", results = [], trend = [] } = sample[selected] || {};
  const points = trend.map((v, i) => `${i * 100 + 20},${140 - v * 3}`).join(" ");

  const report = [
    `Lab report: ${selected}`,
    "",
    "Results",
    ...(results.length ? results.map((r) => `- ${r[0]}: ${r[1]} (${r[2]})`) : ["No results yet"]),
    "",
    "Tests",
    ...mine.map((r) => `- ${r.test}, ${r.date}: ${r.status}`),
  ].join("\n");

  const printReport = () => {
    const win = window.open("", "_blank");
    if (!win) return window.alert("Allow pop-ups to print the report.");
    const pre = win.document.createElement("pre");
    pre.textContent = report;
    pre.style.font = "16px/1.6 Arial, sans-serif";
    win.document.title = `Lab report: ${selected}`;
    win.document.body.appendChild(pre);
    win.focus();
    win.print();
  };

  const mailReport = () => {
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Lab report: ${selected}`)}&body=${encodeURIComponent(report)}`;
  };

  return (
    <div className="p-6 space-y-5">
      <div className="grid xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 space-y-5">
          <div className={card}>
            <h2 className="text-lg font-semibold mb-4">Test overview: {selected}</h2>
            <div className="grid grid-cols-3 gap-4 items-center">
              <div className="col-start-2 row-start-1 row-span-2 mx-auto w-32 h-32 rounded-full bg-blue-50 ring-8 ring-blue-100 flex items-center justify-center text-6xl">
                🧪
              </div>
              {!results.length && <p className="col-span-3 text-center text-gray-500">No results yet.</p>}
              {results.map(([label, value, flag], i) => (
                <div key={label} className={`${["row-start-1 col-start-1", "row-start-2 col-start-1", "row-start-1 col-start-3", "row-start-2 col-start-3"][i]} border-b-2 border-blue-300 pb-2`}>
                  <p className="text-sm text-gray-500">{label}</p>
                  <p className={`font-semibold ${flag === "High" ? "text-red-600" : "text-blue-600"}`}>{value} ({flag})</p>
                </div>
              ))}
            </div>
          </div>

          <div className={card}>
            <h2 className="text-lg font-semibold mb-3">Tests per month: {selected}</h2>
            <svg viewBox="0 0 540 170" className="w-full">
              <polygon points={`20,150 ${points} 520,150`} className="fill-blue-50" />
              <polyline points={points} fill="none" strokeWidth="3" className="stroke-blue-500" />
              {trend.map((v, i) => (
                <g key={months[i]} className="text-xs">
                  <circle cx={i * 100 + 20} cy={140 - v * 3} r="4" className="fill-blue-600" />
                  <text x={i * 100 + 20} y={130 - v * 3} textAnchor="middle" className="fill-gray-700">{v}</text>
                  <text x={i * 100 + 20} y="166" textAnchor="middle" className="fill-gray-500">{months[i]}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        <div className={card}>
          <div className="w-24 h-24 mx-auto rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-3xl font-bold">
            {selected?.slice(-1)}
          </div>
          <div className="mt-3 space-y-2">
            {names.map((n) => (
              <button key={n} onClick={() => setName(n)}
                className={`w-full rounded-md border p-2 font-semibold ${n === selected ? "bg-blue-500 text-white" : "text-gray-700"}`}>
                {n}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 mt-3">
            <button onClick={printReport} disabled={!selected} className="border border-blue-500 text-blue-600 rounded-md py-2 text-sm">Print</button>
            <button onClick={mailReport} disabled={!selected} className="border border-blue-500 text-blue-600 rounded-md py-2 text-sm">Email</button>
          </div>
          <h3 className="font-semibold mt-5 mb-2">Patient tests</h3>
          {mine.map((r) => (
            <div key={r.id} className="border rounded-lg p-3 mb-2 flex justify-between items-center">
              <div>
                <p className="text-sm font-medium">{r.test}</p>
                <p className="text-xs text-gray-500">{r.date}</p>
              </div>
              <Badge tone={tone[r.status]}>{r.status}</Badge>
            </div>
          ))}
        </div>
      </div>

      {showXray ? (
        <div className={card}>
          <div className="flex flex-wrap justify-between gap-3 mb-3">
            <h2 className="text-lg font-semibold">X-ray: {selected}</h2>
            <label className="bg-blue-500 text-white rounded-md px-4 py-2 text-sm cursor-pointer">
              Upload X-ray
              <input type="file" accept="image/*" className="sr-only"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) setXrays({ ...xrays, [selected]: URL.createObjectURL(file) });
                  e.target.value = "";
                }} />
            </label>
          </div>
          <div className="bg-black rounded-lg h-96 flex items-center justify-center">
            {xrays[selected] ? (
              <img src={xrays[selected]} alt={`X-ray of ${selected}`} className="max-h-full max-w-full object-contain" />
            ) : (
              <p className="text-gray-400 text-sm">No X-ray uploaded for this patient.</p>
            )}
          </div>
        </div>
      ) : (
        <div className={card}>
          <h2 className="text-lg font-semibold mb-3">Blood test: {selected}</h2>
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b text-gray-500">
                <th className="py-2">Test</th>
                <th>Result</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {results.map(([label, value, flag]) => (
                <tr key={label} className="border-b">
                  <td className="py-2">{label}</td>
                  <td>{value}</td>
                  <td className={flag === "High" ? "text-red-600" : "text-blue-600"}>{flag}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <CrudTable title={`Lab tests: ${selected}`} addLabel="Order test" fields={fields} rows={mine}
        setRows={(next) => setRows([...next, ...rows.filter((r) => r.patient !== selected)])}
        renderCell={(k, r) => k === "status" ? <Badge tone={tone[r.status]}>{r.status}</Badge> : null} />
    </div>
  );
}