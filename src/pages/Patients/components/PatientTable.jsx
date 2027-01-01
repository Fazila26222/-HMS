import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faEllipsisVertical,
  faPenToSquare,
  faHospitalUser,
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import ProfileImage from "../../../components/ProfileImage.jsx";
import { getAgeLabel, formatDate } from "../patientUtils.js";

// Names only for now. Connect each one to the Billing page later.
const BILLING_SECTIONS = ["OPD", "IPD", "Radiology"];

// Column widths add up to 100% (with the 4% checkbox column) so the table always fits
// the page without a horizontal scrollbar.
const COLUMNS = [
  { label: "Patient Name", width: "w-[18%]" },
  { label: "Age", width: "w-[8%]" },
  { label: "Gender", width: "w-[8%]" },
  { label: "Blood Group", width: "w-[6%]" },
  { label: "Phone", width: "w-[14%]" },
  { label: "Address", width: "w-[11%]" },
  { label: "Registered", width: "w-[9%]" },
  { label: "Status", width: "w-[8%]" },
  { label: "Actions", width: "w-[14%]", center: true },
];

// Same icon-button colours as the Doctors table.
const TONES = {
  blue: "text-blue-500 hover:bg-blue-50",
  amber: "text-amber-600 hover:bg-amber-100",
  gray: "text-gray-500 hover:bg-gray-100",
};

function IconButton({ icon, label, onClick, tone = "blue", showTip = true }) {
  return (
    <span className="relative group inline-flex">
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        className={`w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer transition-colors ${TONES[tone]}`}
      >
        <FontAwesomeIcon icon={icon} />
      </button>
      {showTip && (
        <span
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1
          rounded bg-gray-800 text-white text-xs whitespace-nowrap opacity-0 transition-opacity z-30
          group-hover:opacity-100"
        >
          {label}
        </span>
      )}
    </span>
  );
}

const BADGE = {
  Active: "bg-green-100 text-green-700",
  Inactive: "bg-red-100 text-red-700",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${
        BADGE[status] ?? "bg-gray-100 text-gray-500"
      }`}
    >
      {status || "Not set"}
    </span>
  );
}

// menuSide: which edge the Billing menu lines up with. In the table the buttons sit at the
// right edge of the page, so the menu opens towards the left and never causes a sideways scrollbar.
function RowActions({ patient, menuOpen, menuSide, justify, onToggleMenu, onView, onEdit }) {
  return (
    <div className={`flex flex-wrap items-center gap-1 ${justify}`}>
      {/* Three-dot menu: billing sections */}
      <div className="relative">
        <IconButton
          icon={faEllipsisVertical}
          label="Billing"
          tone="gray"
          showTip={!menuOpen}
          onClick={(e) => {
            e.stopPropagation();
            onToggleMenu(patient.id);
          }}
        />
        {menuOpen && (
          <div
            className={`absolute ${menuSide === "right" ? "right-0" : "left-0"} top-full mt-1 w-40 bg-white
            border border-gray-200 rounded-lg shadow-lg py-1 z-40 text-left`}
          >
            <p className="px-4 py-1 text-xs text-gray-400">Billing</p>
            {BILLING_SECTIONS.map((name) => (
              <button
                key={name}
                type="button"
                className="block w-full text-left px-4 py-2 text-sm font-medium text-blue-500 hover:bg-gray-100 cursor-pointer"
              >
                {name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Bars icon: Show full patient details */}
      <IconButton icon={faBars} label="Show" onClick={() => onView(patient)} />
      <IconButton icon={faPenToSquare} label="Edit Patient" tone="amber" onClick={() => onEdit(patient)} />
    </div>
  );
}

const pageNumbers = (page, totalPages) => {
  let start = Math.max(1, page - 2);
  const end = Math.min(totalPages, start + 4);
  start = Math.max(1, end - 4);
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};

const pagerBtn =
  "min-w-9 h-9 px-2 rounded-md border text-sm flex items-center justify-center cursor-pointer " +
  "disabled:opacity-40 disabled:cursor-not-allowed";

export default function PatientTable({
  patients,
  selectedIds,
  allSelected,
  onToggleSelect,
  onToggleSelectAll,
  onView,
  onEdit,
  page,
  pageSize,
  totalCount,
  onPageChange,
}) {
  const [menuId, setMenuId] = useState(null);

  // Close the billing menu on any outside click or Escape.
  useEffect(() => {
    if (!menuId) return;
    const close = () => setMenuId(null);
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuId]);

  const toggleMenu = (id) => setMenuId((prev) => (prev === id ? null : id));

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const start = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalCount);

  const actionProps = (p) => ({
    patient: p,
    menuOpen: menuId === p.id,
    onToggleMenu: toggleMenu,
    onView,
    onEdit,
  });

  const checkbox = (p) => (
    <input
      type="checkbox"
      checked={selectedIds.includes(p.id)}
      onChange={() => onToggleSelect(p.id)}
      aria-label={`Select ${p.fullName}`}
      className="w-4 h-4 accent-blue-500 cursor-pointer"
    />
  );

  // Row cells: light line between rows, no vertical lines (same as the Doctors table).
  const cell = "px-3 py-3 border-t border-gray-100 align-middle break-words";
  const th = "bg-blue-500 text-white px-3 py-3 font-semibold";

  return (
    <div className="@container">
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
        {patients.length === 0 ? (
          <div className="px-4 py-10 text-center text-gray-500">
            <FontAwesomeIcon icon={faHospitalUser} className="text-3xl text-gray-300 mb-2" />
            <p>No patients found.</p>
          </div>
        ) : (
          <>
            {/* Wide layout: table that always fits the available width */}
            <div className="hidden @4xl:block">
              <table className="w-full table-fixed border-separate border-spacing-0 text-left">
                <thead>
                  <tr>
                    <th className={`${th} w-[4%] rounded-tl-lg`}>
                      <input
                        type="checkbox"
                        checked={allSelected}
                        onChange={onToggleSelectAll}
                        aria-label="Select all patients on this page"
                        className="w-4 h-4 accent-white cursor-pointer"
                      />
                    </th>
                    {COLUMNS.map((col, i) => (
                      <th
                        key={col.label}
                        className={`${th} ${col.width} ${col.center ? "text-center" : ""} ${
                          i === COLUMNS.length - 1 ? "rounded-tr-lg" : ""
                        }`}
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {patients.map((p) => (
                    <tr
                      key={p.id}
                      className={`hover:bg-gray-100 ${selectedIds.includes(p.id) ? "bg-blue-50" : ""}`}
                    >
                      <td className={cell}>{checkbox(p)}</td>
                      <td className={cell}>
                        <div className="flex items-center gap-2">
                          <ProfileImage name={p.fullName} size={36} />
                          <div className="min-w-0">
                            <p className="font-medium text-gray-800">{p.fullName}</p>
                            <p className="text-xs text-gray-500">({p.id})</p>
                          </div>
                        </div>
                      </td>
                      <td className={`${cell} text-sm text-gray-600`}>{getAgeLabel(p)}</td>
                      <td className={`${cell} text-sm text-gray-600`}>{p.gender}</td>
                      <td className={`${cell} text-sm text-gray-600`}>{p.bloodGroup || "—"}</td>
                      <td className={`${cell} text-sm text-gray-600`}>{p.phone || "—"}</td>
                      <td className={`${cell} text-sm text-gray-600`}>{p.address || "—"}</td>
                      <td className={`${cell} text-sm text-gray-600`}>{formatDate(p.registrationDate)}</td>
                      <td className={cell}>
                        <StatusBadge status={p.status} />
                      </td>
                      <td className={cell}>
                        <RowActions {...actionProps(p)} menuSide="right" justify="justify-center" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Narrow layout: one card per patient, still showing every field */}
            <div className="@4xl:hidden">
              <label className="flex items-center gap-3 px-4 py-3 bg-blue-500 text-white rounded-t-lg font-semibold">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={onToggleSelectAll}
                  className="w-4 h-4 accent-white cursor-pointer"
                />
                Select all on this page
              </label>
              {patients.map((p) => (
                <div
                  key={p.id}
                  className={`p-4 space-y-3 border-t border-gray-100 first:border-t-0 ${
                    selectedIds.includes(p.id) ? "bg-blue-50" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {checkbox(p)}
                    <ProfileImage name={p.fullName} size={40} />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-800">{p.fullName}</p>
                      <p className="text-xs text-gray-500">({p.id})</p>
                    </div>
                    <StatusBadge status={p.status} />
                  </div>
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                    {[
                      ["Age", getAgeLabel(p)],
                      ["Gender", p.gender],
                      ["Blood Group", p.bloodGroup || "—"],
                      ["Phone", p.phone || "—"],
                      ["Address", p.address || "—"],
                      ["Registered", formatDate(p.registrationDate)],
                    ].map(([label, value]) => (
                      <div key={label} className="min-w-0">
                        <dt className="text-xs text-gray-500">{label}</dt>
                        <dd className="text-gray-800 break-words">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <RowActions {...actionProps(p)} menuSide="left" justify="justify-start" />
                </div>
              ))}
            </div>
          </>
        )}

        {/* Footer: record count + pagination */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 py-3 border-t border-gray-100">
          <p className="text-sm text-gray-500">
            Records: {start} to {end} of {totalCount}
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              className={`${pagerBtn} bg-gray-100 border-gray-200 text-gray-600 hover:bg-gray-200`}
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              aria-label="Previous page"
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            {pageNumbers(page, totalPages).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => onPageChange(n)}
                className={`${pagerBtn} ${
                  n === page
                    ? "bg-blue-500 border-blue-500 text-white"
                    : "bg-gray-100 border-gray-200 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              className={`${pagerBtn} bg-gray-100 border-gray-200 text-gray-600 hover:bg-gray-200`}
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
              aria-label="Next page"
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}