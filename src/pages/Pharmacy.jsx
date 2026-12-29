import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPills, faTriangleExclamation, faCircleXmark, faMagnifyingGlass, faPlus, faPen, faTrash,
  faFileExport, faSliders, faList, faTableCells,
} from "@fortawesome/free-solid-svg-icons";
import MedicineSales from "./MedicienSales";

const LOW_STOCK = 10; // this number or less means "Low stock"
const PER_PAGE = 5;
const input = "rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm";
const button = `${input} cursor-pointer transition hover:border-blue-500 hover:bg-blue-50 disabled:opacity-40`;
const primary = "cursor-pointer rounded-xl bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-600";
const today = () => new Date().toLocaleDateString("en-CA");

const START = [
  { id: 1, name: "Paracetamol", category: "Painkiller", stock: 119, expiry: "2027-08-30" },
  { id: 2, name: "Amoxicillin", category: "Antibiotic", stock: 5, expiry: "2027-03-15" },
  { id: 3, name: "Vitamin C", category: "Vitamin", stock: 40, expiry: "2026-11-01" },
  { id: 4, name: "Vitamin D", category: "Vitamin", stock: 700, expiry: "2026-12-31" },
];

const isExpired = (m) => m.expiry < today();
const isLow = (m) => Number(m.stock) <= LOW_STOCK;
const statusOf = (m) =>
  isExpired(m) ? "Expired" : Number(m.stock) === 0 ? "Out of stock" : isLow(m) ? "Low stock" : "Available";

const BADGE = {
  Available: "bg-blue-100 text-blue-700",
  "Low stock": "bg-yellow-100 text-yellow-700",
  "Out of stock": "bg-orange-100 text-orange-700",
  Expired: "bg-red-100 text-red-700",
};

const CARDS = [
  { tab: "All", label: "Total Medicines", icon: faPills, test: () => true,
    box: "bg-blue-50 text-blue-600", bar: "bg-blue-500", ring: "ring-blue-500" },
  { tab: "Low", label: "Low or Out of Stock", icon: faTriangleExclamation, test: isLow,
    box: "bg-orange-100 text-orange-600", bar: "bg-orange-500", ring: "ring-orange-500" },
  { tab: "Expired", label: "Expired", icon: faCircleXmark, test: isExpired,
    box: "bg-red-100 text-red-600", bar: "bg-red-500", ring: "ring-red-500" },
];

const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem("pharmacy"));
    if (Array.isArray(saved)) return saved;
  } catch {
    /* nothing usable saved yet */
  }
  return START;
};

export default function Pharmacy() {
  const [rows, setRows] = useState(load);
  const [tab, setTab] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [form, setForm] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [view, setView] = useState("list");

  useEffect(() => {
    localStorage.setItem("pharmacy", JSON.stringify(rows));
  }, [rows]);

  useEffect(() => setPage(1), [tab, search, category, sort]);

  const card = CARDS.find((c) => c.tab === tab);
  const q = search.trim().toLowerCase();
  const filtered = rows.filter(
    (m) => card.test(m) && (category === "All" || m.category === category) &&
      `${m.name} ${m.category}`.toLowerCase().includes(q)
  );
  if (sort) {
    filtered.sort((a, b) => String(a[sort]).localeCompare(String(b[sort]), undefined, { numeric: true }));
  }
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, pages);
  const shown = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const save = (e) => {
    e.preventDefault();
    const medicine = { ...form, name: form.name.trim(), stock: Number(form.stock) };
    setRows(
      medicine.id
        ? rows.map((r) => (r.id === medicine.id ? medicine : r))
        : [...rows, { ...medicine, id: Math.max(0, ...rows.map((r) => r.id)) + 1 }]
    );
    setForm(null);
  };

  const remove = (m) => {
    if (window.confirm(`Delete ${m.name}?`)) setRows(rows.filter((r) => r.id !== m.id));
  };

  const exportCsv = () => {
    const cell = (v) => {
      const text = String(v ?? "");
      const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
      return `"${safe.replace(/"/g, '""')}"`;
    };
    const csv = [
      ["ID", "Medicine", "Category", "Stock", "Expiry date", "Status"],
      ...filtered.map((m) => [m.id, m.name, m.category, m.stock, m.expiry, statusOf(m)]),
    ].map((line) => line.map(cell).join(",")).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "pharmacy.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const name = (m) => (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
        {m.name.charAt(0).toUpperCase()}
      </span>
      <span className="font-medium text-gray-900">{m.name}</span>
    </div>
  );

  const badge = (m) => (
    <span className={`rounded-full px-3 py-1 text-xs ${BADGE[statusOf(m)]}`}>{statusOf(m)}</span>
  );

  const actions = (m) => (
    <div className="flex justify-end gap-2">
      <button aria-label="Edit" title="Edit" onClick={() => setForm(m)}
        className="h-8 w-8 cursor-pointer rounded-lg bg-green-50 text-green-600 hover:bg-green-100">
        <FontAwesomeIcon icon={faPen} />
      </button>
      <button aria-label="Delete" title="Delete" onClick={() => remove(m)}
        className="h-8 w-8 cursor-pointer rounded-lg bg-red-50 text-red-600 hover:bg-red-100">
        <FontAwesomeIcon icon={faTrash} />
      </button>
    </div>
  );

  return (
    <div className="space-y-4 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-blue-600">Pharmacy</h1>
        <div className="flex gap-2">
          <button className={button} onClick={exportCsv}>
            <FontAwesomeIcon icon={faFileExport} /> Export
          </button>
          <button className={primary}
            onClick={() => setForm({ name: "", category: "", stock: "", expiry: "" })}>
            <FontAwesomeIcon icon={faPlus} /> Add New Medicine
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {CARDS.map((c) => {
          const value = rows.filter(c.test).length;
          const pct = rows.length ? Math.round((value / rows.length) * 100) : 0;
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
            <input className="w-full outline-none" value={search} placeholder="Search medicine..."
              onChange={(e) => setSearch(e.target.value)} />
          </label>
          <button className={button} onClick={() => setShowFilters(!showFilters)}>
            <FontAwesomeIcon icon={faSliders} /> Filters
          </button>
          <select className={button} value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort: Default</option>
            <option value="name">Medicine</option>
            <option value="stock">Stock</option>
            <option value="expiry">Expiry date</option>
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
            <label className="flex w-48 flex-col gap-1">Category
              <select className={input} value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>All</option>
                {[...new Set(rows.map((r) => r.category))].map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
          </div>
        )}

        {view === "list" ? (
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-blue-700 text-xs text-white">
                <tr>
                  {["ID", "Medicine", "Category", "Stock", "Expiry date", "Status", "Actions"].map((h) => (
                    <th key={h} className="p-3 last:text-right">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {shown.map((m) => (
                  <tr key={m.id} className="border-t border-gray-100 transition hover:bg-blue-50">
                    <td className="p-3">#MED{String(m.id).padStart(3, "0")}</td>
                    <td className="p-3">{name(m)}</td>
                    <td className="p-3">{m.category}</td>
                    <td className="p-3">{m.stock}</td>
                    <td className="p-3 whitespace-nowrap">{m.expiry}</td>
                    <td className="p-3 whitespace-nowrap">{badge(m)}</td>
                    <td className="p-3">{actions(m)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {shown.map((m) => (
              <div key={m.id} className="space-y-3 rounded-xl border border-gray-200 p-4 text-sm transition hover:shadow-md">
                {name(m)}
                <p>{m.category} | Stock: {m.stock}</p>
                <p>Expiry: {m.expiry}</p>
                <div>{badge(m)}</div>
                {actions(m)}
              </div>
            ))}
          </div>
        )}
          {!shown.length && <p className="py-4 text-center text-gray-500">No medicines found.</p>}

        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Showing {shown.length} of {filtered.length}</span>
          <div className="flex items-center gap-2">
            <button className={button} disabled={current === 1} onClick={() => setPage(current - 1)}>Prev</button>
            <span>{current} / {pages}</span>
            <button className={button} disabled={current === pages} onClick={() => setPage(current + 1)}>Next</button>
          </div>
        </div>
      </div>

      <MedicineSales rows={rows} setRows={setRows} />

      {form && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form onSubmit={save} className="w-full max-w-md space-y-3 rounded-2xl bg-white p-5">
            <h2 className="text-lg font-bold">{form.id ? "Edit" : "Add"} medicine</h2>
            {[["name", "Medicine", "text"], ["category", "Category", "text"],
              ["stock", "Stock", "number"], ["expiry", "Expiry date", "date"]].map(([key, label, type]) => (
              <label key={key} className="flex flex-col gap-1 text-sm">{label}
                <input type={type} min={type === "number" ? "0" : undefined} required
                  className={input} value={form[key]} onChange={change(key)} />
              </label>
            ))}
            <div className="flex justify-end gap-2">
              <button type="button" className={button} onClick={() => setForm(null)}>Close</button>
              <button type="submit" className={primary}>Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}