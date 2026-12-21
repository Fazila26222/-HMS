import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

const STATUS_OPTIONS = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

export default function DoctorFilters({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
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
            placeholder="Search by name, specialization or department..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg outline-none
            focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Status:</span>
          <div className="flex rounded-lg overflow-hidden border border-gray-300">
            {STATUS_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => onStatusChange(option.value)}
                className={`px-4 py-2 text-sm cursor-pointer ${
                  statusFilter === option.value
                    ? "bg-blue-500 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-100 hover:text-blue-400"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-3">
        Showing {resultCount} of {totalCount} doctors
      </p>
    </div>
  );
}