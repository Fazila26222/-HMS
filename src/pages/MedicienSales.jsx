import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass, faPlus,
} from "@fortawesome/free-solid-svg-icons";

const PER_PAGE = 5;
const input = "rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm";
const button = `${input} cursor-pointer transition hover:border-blue-500 hover:bg-blue-50 disabled:opacity-40`;
const empty = { patient: "", medicineId: "", quantity: "", price: "" };

// Extra medicines: [name, category, stock, expiry date]
const MORE_MEDICINES = [
  ["Ibuprofen", "Painkiller", 200, "2028-02-15"],
  ["Aspirin", "Painkiller", 150, "2027-11-20"],
  ["Azithromycin", "Antibiotic", 60, "2027-09-10"],
  ["Ciprofloxacin", "Antibiotic", 80, "2027-12-05"],
  ["Metformin", "Diabetes", 120, "2028-04-30"],
  ["Amlodipine", "Blood pressure", 90, "2028-01-25"],
  ["Omeprazole", "Antacid", 110, "2027-07-18"],
  ["Cetirizine", "Antihistamine", 75, "2027-10-12"],
  ["Salbutamol", "Asthma", 8, "2027-06-22"],
  ["Zinc", "Supplement", 300, "2028-03-08"],
];

const load = () => {
  try {
    return JSON.parse(localStorage.getItem("pharmacySales")) ?? [];
  } catch {
    return [];
  }
};

export default function MedicineSales({ rows, setRows }) {
  const [sales, setSales] = useState(load);
  const [form, setForm] = useState(empty);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    localStorage.setItem("pharmacySales", JSON.stringify(sales));
  }, [sales]);

  useEffect(() => setPage(1), [search]);

  // Adds the extra medicines one time only, so deleted ones stay deleted
  useEffect(() => {
    if (localStorage.getItem("moreMedicinesAdded")) return;
    const lastId = Math.max(0, ...rows.map((r) => r.id));
    const extra = MORE_MEDICINES
      .filter(([name]) => !rows.some((r) => r.name === name))
      .map(([name, category, stock, expiry], i) => ({ id: lastId + i + 1, name, category, stock, expiry }));
    setRows([...rows, ...extra]);
    localStorage.setItem("moreMedicinesAdded", "yes");
  }, []);

  const today = new Date().toLocaleDateString("en-CA");
  const sellable = rows.filter((r) => r.stock > 0 && r.expiry >= today);
  const medicine = sellable.find((r) => r.id === Number(form.medicineId));
  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const sell = (e) => {
    e.preventDefault();
    const quantity = Number(form.quantity);
    if (!medicine || quantity > medicine.stock) return;

    setRows(rows.map((r) => (r.id === medicine.id ? { ...r, stock: r.stock - quantity } : r)));
    setSales([
      {
        id: Math.max(0, ...sales.map((s) => s.id)) + 1,
        patient: form.patient.trim(),
        medicine: medicine.name,
        quantity,
        total: quantity * Number(form.price),
        date: today,
      },
      ...sales,
    ]);
    setForm(empty);
    setPage(1);
  };

  const q = search.trim().toLowerCase();
  const filtered = sales.filter((s) =>
    `${s.patient} ${s.medicine} ${s.date}`.toLowerCase().includes(q)
  );
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, pages);
  const shown = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const units = sales.reduce((n, s) => n + s.quantity, 0);
  const revenue = sales.reduce((n, s) => n + s.total, 0).toFixed(2);

  return (
    <div className="space-y-4">
      <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">Sold to Patients</h2>
          <p className="text-sm text-gray-500">
            Sales: {sales.length} | Units: {units} | Revenue: {revenue}
          </p>
        </div>

        <form onSubmit={sell} className="grid gap-3 rounded-xl bg-blue-50 p-4 md:grid-cols-5">
          <input className={input} required placeholder="Patient name" value={form.patient}
            onChange={change("patient")} />
          <select className={input} required value={form.medicineId} onChange={change("medicineId")}>
            <option value="">Select medicine</option>
            {sellable.map((r) => (
              <option key={r.id} value={r.id}>{r.name} ({r.stock} left)</option>
            ))}
          </select>
          <input className={input} required type="number" min="1" max={medicine?.stock} step="1"
            placeholder="Quantity" value={form.quantity} onChange={change("quantity")} />
          <input className={input} required type="number" min="0" step="0.01"
            placeholder="Price per unit" value={form.price} onChange={change("price")} />
          <button type="submit"
            className="cursor-pointer rounded-xl bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-600">
            <FontAwesomeIcon icon={faPlus} /> Sell
          </button>
        </form>

        <label className={`${input} flex items-center gap-2`}>
          <FontAwesomeIcon icon={faMagnifyingGlass} className="text-gray-400" />
          <input className="w-full outline-none" value={search} placeholder="Search sales..."
            onChange={(e) => setSearch(e.target.value)} />
        </label>

        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-blue-700 text-xs text-white">
              <tr>
                {["Sale ID", "Patient", "Medicine", "Quantity", "Total", "Date"].map((h) => (
                  <th key={h} className="p-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map((s) => (
                <tr key={s.id} className="border-t border-gray-100 transition hover:bg-blue-50">
                  <td className="p-3">#SAL{String(s.id).padStart(3, "0")}</td>
                  <td className="p-3 font-medium">{s.patient}</td>
                  <td className="p-3">{s.medicine}</td>
                  <td className="p-3">{s.quantity}</td>
                  <td className="p-3">{s.total.toFixed(2)}</td>
                  <td className="p-3 whitespace-nowrap">{s.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!shown.length && <p className="py-4 text-center text-gray-500">No sales found.</p>}
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Showing {shown.length} of {filtered.length}</span>
          <div className="flex items-center gap-2">
            <button className={button} disabled={current === 1} onClick={() => setPage(current - 1)}>Prev</button>
            <span>{current} / {pages}</span>
            <button className={button} disabled={current === pages} onClick={() => setPage(current + 1)}>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}