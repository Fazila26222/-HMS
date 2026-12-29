import { useState } from "react";

const input = "border border-gray-300 rounded-md px-3 py-2 text-sm w-full";
const tones = {
  blue: "bg-blue-100 text-blue-700",
  yellow: "bg-yellow-100 text-yellow-700",
  red: "bg-red-100 text-red-700",
};

export const Badge = ({ tone, children }) => (
  <span className={`px-2 py-1 rounded text-xs font-medium ${tones[tone]}`}>{children}</span>
);

export const Stats = ({ items }) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
    {items.map(([label, value]) => (
      <div key={label} className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-2xl font-bold mt-1">{value}</p>
      </div>
    ))}
  </div>
);

// fields: [{ key, label, type?, options? }]
export function CrudTable({ title, fields, rows, setRows, addLabel, renderCell, actions }) {
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(null);

  const shown = rows.filter((r) =>
    Object.values(r).join(" ").toLowerCase().includes(search.toLowerCase())
  );

  const save = (e) => {
    e.preventDefault();
    const data = { ...form };
    fields.forEach((f) => f.type === "number" && (data[f.key] = Number(data[f.key])));
    setRows(form.id ? rows.map((r) => (r.id === form.id ? data : r)) : [{ ...data, id: Date.now() }, ...rows]);
    setForm(null);
  };

  const blank = () =>
    Object.fromEntries(fields.map((f) => [f.key, f.options ? f.options[0] : ""]));

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
      <div className="flex flex-wrap gap-3 justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <div className="flex gap-2">
          <input className={input} placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
          <button onClick={() => setForm(blank())} className="bg-blue-500 text-white rounded-md px-4 py-2 text-sm whitespace-nowrap">
            {addLabel}
          </button>
        </div>
      </div>

      {form && (
        <form onSubmit={save} className="grid md:grid-cols-3 gap-3 bg-gray-50 p-4 rounded-md mb-4">
          {fields.map((f) => (
            <label key={f.key} className="text-sm text-gray-600">
              {f.label}
              {f.options ? (
                <select className={input} value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}>
                  {f.options.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input required min="0" type={f.type || "text"} className={input} value={form[f.key]}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
              )}
            </label>
          ))}
          <div className="md:col-span-3 flex gap-2">
            <button className="bg-blue-500 text-white rounded-md px-4 py-2 text-sm">Save</button>
            <button type="button" onClick={() => setForm(null)} className="border rounded-md px-4 py-2 text-sm">Cancel</button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-gray-500 border-b">
            <tr>
              {fields.map((f) => <th key={f.key} className="py-2 pr-4 font-medium">{f.label}</th>)}
              <th className="py-2 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id} className="border-b last:border-0">
                {fields.map((f) => <td key={f.key} className="py-3 pr-4">{renderCell?.(f.key, r) ?? r[f.key]}</td>)}
                <td className="py-3 whitespace-nowrap space-x-3">
                  {actions?.(r)}
                  <button onClick={() => setForm(r)} className="text-blue-600">Edit</button>
                  <button onClick={() => window.confirm("Delete this entry?") && setRows(rows.filter((x) => x.id !== r.id))} className="text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!shown.length && <p className="text-center text-gray-500 py-6">No entries found.</p>}
      </div>
    </div>
  );
}