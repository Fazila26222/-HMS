import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faXmark } from "@fortawesome/free-solid-svg-icons";

const selectClass =
  "px-3 py-2 border border-gray-300 rounded-lg outline-none bg-white text-gray-700 " +
  "focus:ring-2 focus:ring-blue-500 focus:border-transparent";

export default function PatientFilters({
  searchTerm,
  onSearchChange,
  genderFilter,
  onGenderChange,
  statusFilter,
  onStatusChange,
  hasFilters,
  onClear,
  resultCount,
  totalCount,
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        <div className="relative flex-1">
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-500"
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name, patient ID or phone number..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg outline-none
            focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-gray-500">
          Gender:
          <select value={genderFilter} onChange={(e) => onGenderChange(e.target.value)} className={selectClass}>
            <option value="all">All</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </label>

        <label className="flex items-center gap-2 text-sm text-gray-500">
          Status:
          <select value={statusFilter} onChange={(e) => onStatusChange(e.target.value)} className={selectClass}>
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </label>

        {hasFilters && (
          <button
            onClick={onClear}
            className="px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 hover:text-blue-400 flex items-center gap-2 cursor-pointer"
          >
            <FontAwesomeIcon icon={faXmark} />
            Clear Filters
          </button>
        )}
      </div>

      <p className="text-sm text-gray-500 mt-3">
        Showing {resultCount} of {totalCount} patients
      </p>
    </div>
  );
}