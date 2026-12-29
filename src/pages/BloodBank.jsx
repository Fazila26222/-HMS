import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDroplet, faVial, faUsers, faShareFromSquare, faMagnifyingGlass, faPlus, faTrash,
} from "@fortawesome/free-solid-svg-icons";

const GROUPS = ["B+", "A+", "AB-", "AB+", "O-", "A-", "B-", "O+"];
const COMPONENTS = ["Platelets", "Plasma", "Cryo", "White Cells & Granulocytes", "Red Cells"];
const UNITS = ["ml", "Litre", "g/dl"];
const CHARGES = {
  "Blood Processing": { "Whole Blood": 100, "Cross Match": 40 },
  "Screening": { "Basic Screening": 25, "Full Screening": 60 },
};

const PER_PAGE = 5;
const input = "w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-blue-500 disabled:bg-gray-100";
const blueBtn = "cursor-pointer rounded-xl bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-600";
const lightBtn = "cursor-pointer rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm transition hover:border-blue-500 hover:bg-blue-50 disabled:opacity-40";
const today = () => new Date().toLocaleDateString("en-IN");

const SAMPLE_DONORS = []; // add donors with the "Donor Details" button

function useStored(key, initial = []) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      return Array.isArray(saved) ? saved : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);
  return [value, setValue];
}

function Field({ label, required, children }) {
  return (
    <label className="block text-sm font-medium text-gray-700">
      {label} {required && <span className="text-red-500">*</span>}
      <div className="mt-1">{children}</div>
    </label>
  );
}

function Select({ options, ...props }) {
  return (
    <select className={input} {...props}>
      <option value="">Select</option>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  );
}

function Modal({ title, onClose, onSubmit, children }) {
  const submit = (e) => {
    e.preventDefault();
    onSubmit?.(Object.fromEntries(new FormData(e.target)), e.target);
  };
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <form onSubmit={submit} className="bg-white rounded-lg w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="bg-blue-600 text-white px-4 py-3 flex justify-between font-semibold">
          {title}
          <button type="button" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="p-4 overflow-auto space-y-4">{children}</div>
        <div className="border-t border-gray-200 bg-gray-50 p-3 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="border border-gray-200 rounded-full px-5 py-2 text-sm">Cancel</button>
          {onSubmit && <button className={blueBtn}>Save</button>}
        </div>
      </form>
    </div>
  );
}

function Table({ head, rows }) {
  const [page, setPage] = useState(1);
  const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE));
  const current = Math.min(page, pages);
  const shown = rows.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-blue-700 text-xs text-white">
            <tr>{head.map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
          </thead>
          <tbody>
            {shown.map(([id, ...cells]) => (
              <tr key={id} className="border-t border-gray-100 transition hover:bg-blue-50">
                {cells.map((c, i) => <td key={i} className="p-3">{c}</td>)}
              </tr>
            ))}
            {!rows.length && (
              <tr><td colSpan={head.length} className="p-4 text-center text-gray-400">No records</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>Showing {shown.length} of {rows.length}</span>
        <div className="flex items-center gap-2">
          <button type="button" className={lightBtn} disabled={current === 1} onClick={() => setPage(current - 1)}>Prev</button>
          <span>{current} / {pages}</span>
          <button type="button" className={lightBtn} disabled={current === pages} onClick={() => setPage(current + 1)}>Next</button>
        </div>
      </div>
    </div>
  );
}

function DonorForm({ donors, group, onClose, onSave }) {
  const [category, setCategory] = useState("");
  const [charge, setCharge] = useState("");
  const [amount, setAmount] = useState("");
  const [discount, setDiscount] = useState(0);
  const [tax, setTax] = useState(0);

  const total = Number(amount) || 0;
  const discountAmt = (total * discount) / 100;
  const taxAmt = ((total - discountAmt) * tax) / 100;
  const net = total - discountAmt + taxAmt;

  return (
    <Modal title={`Blood Donor Details (${group})`} onClose={onClose}
      onSubmit={(data) => onSave({ ...data, net })}>
      {!donors.length && (
        <p className="text-red-600 text-sm">Add a donor first using the "Donor Details" button.</p>
      )}
      <div className="grid md:grid-cols-3 gap-4">
        <Field label="Blood Donor" required>
          <Select name="donor" required options={donors.map((d) => d.name)} />
        </Field>
        <Field label="Donate Date" required><input type="date" name="date" required className={input} /></Field>
        <Field label="Bag" required><input name="bag" required className={input} /></Field>
        <Field label="Volume"><input type="number" min="0" name="volume" className={input} /></Field>
        <Field label="Unit Type"><Select name="unit" options={UNITS} /></Field>
        <Field label="Lot"><input name="lot" className={input} /></Field>
        <Field label="Charge Category" required>
          <Select name="category" required options={Object.keys(CHARGES)} value={category}
            onChange={(e) => { setCategory(e.target.value); setCharge(""); setAmount(""); }} />
        </Field>
        <Field label="Charge Name" required>
          <Select name="charge" required options={Object.keys(CHARGES[category] || {})} value={charge}
            onChange={(e) => { setCharge(e.target.value); setAmount(CHARGES[category]?.[e.target.value] ?? ""); }} />
        </Field>
        <Field label="Standard Charge ($)" required>
          <input type="number" min="0" required value={amount} onChange={(e) => setAmount(e.target.value)} className={input} />
        </Field>
      </div>
      <Field label="Institution"><input name="institution" className={input} /></Field>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Note"><textarea name="note" rows="4" className={input} /></Field>
        <div className="border border-gray-200 rounded-xl p-3 space-y-3 text-sm">
          <p className="font-semibold">Net Amount ($)</p>
          <p className="flex justify-between">Total <span>{total.toFixed(2)}</span></p>
          <Field label="Discount (%)">
            <input type="number" min="0" max="100" value={discount} onChange={(e) => setDiscount(e.target.value)} className={input} />
          </Field>
          <Field label="Tax (%)">
            <input type="number" min="0" max="100" value={tax} onChange={(e) => setTax(e.target.value)} className={input} />
          </Field>
          <p className="flex justify-between font-semibold text-blue-700">Net Amount <span>{net.toFixed(2)}</span></p>
          <Field label="Payment Mode">
            <select name="mode" className={input}>
              {["Cash", "Card", "UPI", "Cheque"].map((m) => <option key={m}>{m}</option>)}
            </select>
          </Field>
          <Field label="Payment Amount ($)" required>
            <input type="number" min="0" step="0.01" name="paid" required className={input} />
          </Field>
        </div>
      </div>
    </Modal>
  );
}

function ComponentForm({ bags, initialGroup, onClose, onSave }) {
  const [group, setGroup] = useState(initialGroup);
  const [source, setSource] = useState("");
  const [picked, setPicked] = useState({});
  const available = bags.filter((b) => b.group === group);

  const submit = (data) => {
    const items = COMPONENTS.filter((n) => picked[n]).map((n) => ({
      id: crypto.randomUUID(), group, name: n,
      bag: data[`${n}-bag`], volume: data[`${n}-volume`], unit: data[`${n}-unit`],
      lot: data[`${n}-lot`], institution: data[`${n}-institution`],
    }));
    if (!items.length) return alert("Select at least one component.");
    onSave(items, source);
  };

  return (
    <Modal title="Add Components" onClose={onClose} onSubmit={submit}>
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Blood Group" required>
          <select className={input} value={group}
            onChange={(e) => { setGroup(e.target.value); setSource(""); setPicked({}); }}>
            {GROUPS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </Field>
        <Field label="Bag" required>
          <select className={input} required value={source} onChange={(e) => setSource(e.target.value)}>
            <option value="">Select</option>
            {available.map((b) => <option key={b.id} value={b.id}>{b.bag}</option>)}
          </select>
        </Field>
      </div>
      <div className="overflow-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr>{["Component", "Bag *", "Volume", "Unit", "Lot *", "Institution"].map((h) => <th key={h} className="p-2">{h}</th>)}</tr>
          </thead>
          <tbody>
            {COMPONENTS.map((n) => {
              const off = !picked[n];
              return (
                <tr key={n} className="border-t border-gray-100">
                  <td className="p-2">
                    <label className="flex gap-2">
                      <input type="checkbox" disabled={!source} checked={!!picked[n]}
                        onChange={(e) => setPicked({ ...picked, [n]: e.target.checked })} />
                      {n}
                    </label>
                  </td>
                  <td className="p-2"><input name={`${n}-bag`} required disabled={off} className={input} /></td>
                  <td className="p-2"><input type="number" min="0" name={`${n}-volume`} disabled={off} className={input} /></td>
                  <td className="p-2"><Select name={`${n}-unit`} disabled={off} options={UNITS} /></td>
                  <td className="p-2"><input name={`${n}-lot`} required disabled={off} className={input} /></td>
                  <td className="p-2"><input name={`${n}-institution`} disabled={off} className={input} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Modal>
  );
}

export default function BloodBank() {
  const [group, setGroup] = useState("B+");
  const [modal, setModal] = useState(null);
  const [donors, setDonors] = useStored("bbMyDonors", SAMPLE_DONORS);
  const [bags, setBags] = useStored("bbBags");
  const [comps, setComps] = useStored("bbComponents");
  const [issues, setIssues] = useStored("bbIssues");
  const [tab, setTab] = useState("All"); // All | Blood | Components
  const [search, setSearch] = useState("");
  const [pending, setPending] = useState(null); // item waiting to be issued
  const close = () => setModal(null);

  const matches = (item) =>
    [item.bag, item.lot, item.institution, item.name].join(" ").toLowerCase()
      .includes(search.trim().toLowerCase());
  const groupBags = bags.filter((b) => b.group === group && matches(b));
  const groupComps = comps.filter((c) => c.group === group && matches(c));

  const statCards = [
    { label: "Blood Bags", value: bags.length, icon: faDroplet, active: tab === "Blood",
      onClick: () => setTab(tab === "Blood" ? "All" : "Blood"),
      box: "bg-red-100 text-red-600", ring: "ring-red-500" },
    { label: "Components", value: comps.length, icon: faVial, active: tab === "Components",
      onClick: () => setTab(tab === "Components" ? "All" : "Components"),
      box: "bg-orange-100 text-orange-600", ring: "ring-orange-500" },
    { label: "Donors", value: donors.length, icon: faUsers, onClick: () => setModal("donors"),
      box: "bg-blue-50 text-blue-600", ring: "ring-blue-500" },
    { label: "Issued", value: issues.length, icon: faShareFromSquare,
      onClick: () => setModal("bloodIssue"),
      box: "bg-green-100 text-green-600", ring: "ring-green-500" },
  ];

  // opens the patient name popup
  const issue = (item, type, remove) => setPending({ item, type, remove });

  const saveIssue = (data) => {
    const patient = data.patient.trim();
    if (!patient) return;
    const { item, type, remove } = pending;
    setIssues([...issues, {
      id: crypto.randomUUID(), type, group: item.group,
      name: item.name || "Blood", bag: item.bag, patient, date: today(),
    }]);
    remove((list) => list.filter((x) => x.id !== item.id));
    setPending(null);
  };

  const issueBtn = (item, type, remove) => (
    <button onClick={() => issue(item, type, remove)}
      className="cursor-pointer rounded-lg bg-blue-50 px-3 py-1 text-blue-700 hover:bg-blue-100">Issue</button>
  );

  // red trash icon shown inside each row
  const trash = (label, onDelete) => (
    <button type="button" title="Delete" aria-label={`Delete ${label}`}
      onClick={() => window.confirm(`Delete ${label}?`) && onDelete()}
      className="h-8 w-8 cursor-pointer rounded-lg bg-red-50 text-red-600 hover:bg-red-100">
      <FontAwesomeIcon icon={faTrash} />
    </button>
  );

  const actions = (item, type, setList) => (
    <div className="flex gap-2">
      {issueBtn(item, type, setList)}
      {trash(`bag ${item.bag}`, () => setList((list) => list.filter((x) => x.id !== item.id)))}
    </div>
  );

  const card = (title, count, add, head, rows) => (
    <div className="space-y-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">{title}</h3>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">{count} Bags</span>
          <button onClick={add} aria-label={`Add ${title}`} className="h-8 w-8 cursor-pointer rounded-lg bg-blue-500 text-white hover:bg-blue-600">
            <FontAwesomeIcon icon={faPlus} />
          </button>
        </div>
      </div>
      <Table key={`${group}-${search}`} head={head} rows={rows} />
    </div>
  );

  const history = (type) => (
    <Modal title={type === "Blood" ? "Blood Issue Details" : "Component Issue Details"} onClose={close}>
      <Table head={["Patient", "Group", "Item", "Bag", "Date"]}
        rows={issues.filter((i) => i.type === type).map((i) => [i.id, i.patient, i.group, i.name, i.bag, i.date])} />
    </Modal>
  );

  return (
    <div className="space-y-4 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-blue-600">Blood Bank</h1>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setModal("bloodIssue")} className={lightBtn}>Blood Issue Details</button>
          <button onClick={() => setModal("compIssue")} className={lightBtn}>Component Issue</button>
          <button onClick={() => setModal("donors")} className={blueBtn}>Donor Details</button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map((c) => (
          <button key={c.label} onClick={c.onClick}
            className={`flex cursor-pointer items-center gap-3 rounded-xl border bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
              c.active ? `border-transparent ring-2 ${c.ring}` : "border-gray-200"
            }`}>
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg ${c.box}`}>
              <FontAwesomeIcon icon={c.icon} />
            </span>
            <div>
              <p className="text-2xl font-bold leading-tight text-gray-900">{c.value}</p>
              <p className="text-xs text-gray-500">{c.label}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="space-y-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <label className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="text-gray-400" />
          <input className="w-full outline-none" value={search} placeholder="Search by bag, lot, institution..."
            onChange={(e) => setSearch(e.target.value)} />
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase text-gray-400">Blood Group</span>
          {GROUPS.map((g) => (
            <button key={g} onClick={() => setGroup(g)}
              className={`cursor-pointer rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                g === group ? "border-blue-500 bg-blue-500 text-white" : "border-gray-200 bg-white hover:border-blue-500 hover:bg-blue-50"
              }`}>
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className={`grid items-start gap-4 ${tab === "All" ? "xl:grid-cols-2" : ""}`}>
        {tab !== "Components" && card("Blood", groupBags.length, () => setModal("addBlood"),
          ["Bags", "Lot", "Institution", "Action"],
          groupBags.map((b) => [b.id, `${b.bag} (${b.volume || "-"} ${b.unit})`, b.lot, b.institution,
            actions(b, "Blood", setBags)]))}
        {tab !== "Blood" && card("Components", groupComps.length, () => setModal("addComp"),
          ["Bags", "Lot", "Components", "Action"],
          groupComps.map((c) => [c.id, `${c.bag} (${c.volume || "-"} ${c.unit})`, c.lot, c.name,
            actions(c, "Component", setComps)]))}
      </div>

      {modal === "donors" && (
        <Modal title="Donor Details" onClose={close}
          onSubmit={(data, form) => {
            setDonors([...donors, { id: crypto.randomUUID(), ...data }]);
            form.reset();
          }}>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Donor Name" required><input name="name" required className={input} /></Field>
            <Field label="Phone"><input name="phone" className={input} /></Field>
          </div>
          <Table head={["Name", "Phone", "Action"]}
            rows={donors.map((d) => [d.id, d.name, d.phone,
              trash(d.name, () => setDonors((list) => list.filter((x) => x.id !== d.id)))])} />
        </Modal>
      )}
      {modal === "addBlood" && (
        <DonorForm donors={donors} group={group} onClose={close}
          onSave={(data) => { setBags([...bags, { id: crypto.randomUUID(), group, ...data }]); close(); }} />
      )}
      {modal === "addComp" && (
        <ComponentForm bags={bags} initialGroup={group} onClose={close}
          onSave={(items, source) => {
            setComps([...comps, ...items]);
            setBags(bags.filter((b) => b.id !== source));
            setGroup(items[0].group);
            close();
          }} />
      )}
      {modal === "bloodIssue" && history("Blood")}
      {modal === "compIssue" && history("Component")}
      {pending && (
        <Modal title={`Issue bag ${pending.item.bag}`} onClose={() => setPending(null)} onSubmit={saveIssue}>
          <Field label="Patient Name" required>
            <input name="patient" required autoFocus className={input} />
          </Field>
        </Modal>
      )}
    </div>
  );
}